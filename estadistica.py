import pandas as pd
import numpy as np

datos_encuestas = {
    'estrato': [1, 2, 3, 4, 5, 6, ],
    'gasto_cop_mensual': [
        450000, 600000, 275000, 330000, 105000, 520000
    ]
}

df = pd.DataFrame(datos_encuestas)

# 3. Calcular el promedio de gasto mensual en pesos por estrato.#    Usamos 'groupby' para agrupar por estrato y 'mean' para obtener el promedio.
promedio_gasto_por_estrato = df.groupby('estrato')['gasto_cop_mensual'].mean().reset_index()

# 4. Formatear la salida para que se vea profesional.
print("Análisis Estadístico - Gasto Mensual en COP")
print("="*50)
print("\nPromedio de Gasto Mensual (COP) por Estrato:")

for index, row in promedio_gasto_por_estrato.iterrows():
    estrato = int(row['estrato'])
    promedio = int(round(row['gasto_cop_mensual']))
    print(f"Estrato {estrato}: {promedio:,.0f} COP/mes")

print("\n" + "="*50)

desviacion_estandar_total = np.std(df['gasto_cop_mensual'])
print(f"Desviación estándar del gasto total: {desviacion_estandar_total:,.0f} COP")