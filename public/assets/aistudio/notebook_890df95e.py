from pyspark.sql import functions as F
from pyspark.sql.window import Window
import com.microsoft.spark.fabric
from com.microsoft.spark.fabric.Constants import Constants

# 1. EXTRACTION depuis le Lakehouse
df_reg = (spark.read.option("header", "true").option("sep", ";")
          .option("encoding", "ISO-8859-1").csv("Files/REGION.csv"))

df_dep = (spark.read.option("header", "true").option("sep", ";")
          .option("encoding", "ISO-8859-1").csv("Files/DEPARTEMENT.csv"))

df_pop = (spark.read.option("header", "true").option("sep", ";")
          .option("encoding", "UTF-8").csv("Files/population_departements_1975_2023.csv"))

# 2. TRANSFORMATION ET GESTION DES ERREURS

# Anomalie 1 : ajout de la région Bretagne (53) manquante
bretagne = spark.createDataFrame([("53", "Bretagne")], ["REGION_ID", "REGION_NOM"])
df_reg_clean = df_reg.union(bretagne).dropDuplicates(["REGION_ID"])

# Anomalie 2 : suppression des doublons sur le département 46 (Lot)
df_dep_clean = df_dep.dropDuplicates(["DEPARTEMENT_ID"])

# Construction de Dim_Geographie
dim_geographie = (df_dep_clean.join(df_reg_clean, on="REGION_ID", how="left")
    .select(
        F.col("DEPARTEMENT_ID").alias("departement_id"),
        F.col("DEPARTEMENT_NOM").alias("departement_nom"),
        F.col("REGION_ID").alias("region_id"),
        F.col("REGION_NOM").alias("region_nom")
    ))

# Nettoyage de la table population (Anomalies 3, 4 et 5)
# Pour la valeur aberrante 80329999 (2014, dept 36, Femmes 50-54 ans), on la remplace par 7902 (valeur de 2013 et 2015)
df_pop_clean = (df_pop
    .withColumn("annee", F.col("annee").cast("int"))
    .withColumn("nombre", F.col("nombre").cast("int"))
    .withColumn("genre", F.when(F.col("genre") == "Femmmes", "Femmes").otherwise(F.col("genre")))
    .withColumn("tranche_age", F.when(F.col("tranche_age") == "25 à 28 ans", "25 à 29 ans").otherwise(F.col("tranche_age")))
    .withColumn("nombre", F.when(F.col("nombre") > 500000, 7902).otherwise(F.col("nombre")))
)

# Construction de Dim_Temps
dim_temps = (df_pop_clean.select("annee").distinct()
    .withColumn("decennie", (F.floor(F.col("annee") / 10) * 10).cast("int")))

# Construction de Dim_Genre
dim_genre = (spark.createDataFrame([(1, "Hommes"), (2, "Femmes")], ["genre_id", "genre_libelle"])
    .withColumn("genre_id", F.col("genre_id").cast("int")))

# Construction de Dim_Tranche_Age (triée chronologiquement grâce au premier chiffre de la tranche)
window_age = Window.orderBy(F.regexp_extract("tranche_age", r"^(\d+)", 1).cast("int"), "tranche_age")
dim_tranche_age = (df_pop_clean.select("tranche_age").distinct()
    .withColumn("tranche_age_id", F.row_number().over(window_age))
    .select("tranche_age_id", F.col("tranche_age").alias("tranche_age_libelle")))

# Construction de Fact_Population
fact_population = (df_pop_clean
    .join(dim_genre, df_pop_clean.genre == dim_genre.genre_libelle, "left")
    .join(dim_tranche_age, df_pop_clean.tranche_age == dim_tranche_age.tranche_age_libelle, "left")
    .select("annee", "departement_id", "tranche_age_id", "genre_id", "nombre"))

# 3. CHARGEMENT dans le Warehouse
warehouse = "WH_Population"

dim_geographie.write.mode("overwrite").synapsesql(f"{warehouse}.dbo.Dim_Geographie")
dim_temps.write.mode("overwrite").synapsesql(f"{warehouse}.dbo.Dim_Temps")
dim_tranche_age.write.mode("overwrite").synapsesql(f"{warehouse}.dbo.Dim_Tranche_Age")
dim_genre.write.mode("overwrite").synapsesql(f"{warehouse}.dbo.Dim_Genre")
fact_population.write.mode("overwrite").synapsesql(f"{warehouse}.dbo.Fact_Population")

print("ETL terminé avec succès.")