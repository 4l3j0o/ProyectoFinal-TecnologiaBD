
import pyodbc
import requests
import json
import time
from typing import List, Optional

SQL_SERVER = "localhost"
SQL_PORT = 1444
SQL_DATABASE = "RestauranteDB"
SQL_USER = "sa"
SQL_PASSWORD = "YourStrong@Passw0rd"
SQL_DRIVER = "{ODBC Driver 18 for SQL Server}"

OLLAMA_URL = "http://localhost:11435/api/embeddings"
OLLAMA_MODEL = "nomic-embed-text:latest"

CONNECTION_STRING = (
    f"DRIVER={SQL_DRIVER};"
    f"SERVER={SQL_SERVER},{SQL_PORT};"
    f"DATABASE={SQL_DATABASE};"
    f"UID={SQL_USER};"
    f"PWD={SQL_PASSWORD};"
    f"Encrypt=yes;"
    f"TrustServerCertificate=yes;"
)

def get_connection():
    return pyodbc.connect(CONNECTION_STRING)

def generate_embedding(text: str) -> Optional[List[float]]:
    try:
        payload = {
            "model": OLLAMA_MODEL,
            "prompt": text
        }

        response = requests.post(OLLAMA_URL, json=payload, timeout=60)
        response.raise_for_status()

        data = response.json()
        embedding = data.get("embedding")

        if embedding and len(embedding) == 768:
            return embedding
        else:
            print(f"  ⚠ Embedding con tamaño incorrecto: {len(embedding) if embedding else 0}")
            return None

    except requests.exceptions.RequestException as e:
        print(f"  ✗ Error llamando a Ollama: {e}")
        return None
    except Exception as e:
        print(f"  ✗ Error procesando embedding: {e}")
        return None

def process_platos(conn):
    cursor = conn.cursor()

    cursor.execute("""
        SELECT Id, Nombre, Descripcion
        FROM Platos
        WHERE Embedding IS NULL
    """)

    platos = cursor.fetchall()

    if not platos:
        print("✓ Todos los platos ya tienen embeddings.")
        return

    print(f"\n📝 Procesando {len(platos)} platos...")

    for plato in platos:
        plato_id, nombre, descripcion = plato
        print(f"  - {nombre} (ID: {plato_id})")

        text_to_embed = f"{nombre}. {descripcion}"

        embedding = generate_embedding(text_to_embed)

        if embedding:

            embedding_json = "[" + ",".join(map(str, embedding)) + "]"

            try:

                update_query = """
                    UPDATE Platos
                    SET Embedding = CAST(CAST(? AS VARCHAR(MAX)) AS VECTOR(768))
                    WHERE Id = ?
                """
                cursor.execute(update_query, (embedding_json, plato_id))
                conn.commit()
                print(f"  ✓ Embedding generado y guardado")
            except Exception as e:
                conn.rollback()
                print(f"  ✗ Error guardando embedding: {e}")
        else:
            print(f"  ✗ No se pudo generar embedding")

        time.sleep(0.5)

def process_vinos(conn):
    cursor = conn.cursor()

    cursor.execute("""
        SELECT Id, Nombre, Descripcion
        FROM Vinos
        WHERE Embedding IS NULL
    """)

    vinos = cursor.fetchall()

    if not vinos:
        print("✓ Todos los vinos ya tienen embeddings.")
        return

    print(f"\n🍷 Procesando {len(vinos)} vinos...")

    for vino in vinos:
        vino_id, nombre, descripcion = vino
        print(f"  - {nombre} (ID: {vino_id})")

        cursor.execute("SELECT Tipo FROM Vinos WHERE Id = ?", (vino_id,))
        tipo = cursor.fetchone()[0]

        text_to_embed = f"{nombre} {tipo}. {descripcion}"

        embedding = generate_embedding(text_to_embed)

        if embedding:

            embedding_json = "[" + ",".join(map(str, embedding)) + "]"

            try:

                update_query = """
                    UPDATE Vinos
                    SET Embedding = CAST(CAST(? AS VARCHAR(MAX)) AS VECTOR(768))
                    WHERE Id = ?
                """
                cursor.execute(update_query, (embedding_json, vino_id))
                conn.commit()
                print(f"  ✓ Embedding generado y guardado")
            except Exception as e:
                conn.rollback()
                print(f"  ✗ Error guardando embedding: {e}")
        else:
            print(f"  ✗ No se pudo generar embedding")

        time.sleep(0.5)

def check_ollama_available():
    try:
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        response.raise_for_status()

        data = response.json()
        models = [m["name"] for m in data.get("models", [])]

        if OLLAMA_MODEL in models:
            print(f"✓ Ollama disponible con modelo '{OLLAMA_MODEL}'")
            return True
        else:
            print(f"⚠ Ollama disponible pero modelo '{OLLAMA_MODEL}' no encontrado.")
            print(f"  Modelos disponibles: {', '.join(models)}")
            print(f"  Para instalar el modelo, ejecute: docker exec -it restaurante-ollama ollama pull {OLLAMA_MODEL}")
            return False

    except requests.exceptions.RequestException as e:
        print(f"✗ Ollama no está disponible: {e}")
        print("  Asegúrese de que el contenedor de Ollama esté corriendo:")
        print("  docker compose up -d ollama")
        return False

def main():
    print("=" * 60)
    print("Generador de Embeddings - RestauranteDB")
    print("=" * 60)

    if not check_ollama_available():
        return

    try:

        print("\n🔌 Conectando a SQL Server...")
        conn = get_connection()
        print("✓ Conexión establecida")

        process_platos(conn)

        process_vinos(conn)

        conn.close()
        print("\n✓ Proceso completado exitosamente")

    except pyodbc.Error as e:
        print(f"\n✗ Error de conexión a SQL Server: {e}")
        print("  Asegúrese de que SQL Server esté corriendo:")
        print("  docker compose up -d sqlserver")
    except Exception as e:
        print(f"\n✗ Error inesperado: {e}")

if __name__ == "__main__":
    main()
