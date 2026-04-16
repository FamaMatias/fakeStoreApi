# Estructura escalable para pruebas de performance con k6

Esta carpeta centraliza la ejecucion de pruebas de performance y separa responsabilidades.

## Estructura

- `tests/`: casos de prueba (escenarios de negocio).
- `config/`: perfiles de carga y thresholds.
- `lib/`: utilidades reutilizables (parseo de CSV, helpers).
- `data/`: datasets para parametrizacion.

## Ejecucion

Desde la raiz del proyecto:

```bash
k6 run performance/k6/tests/login.test.js
```

Perfiles disponibles:

```bash
TEST_TYPE=load k6 run performance/k6/tests/login.test.js
TEST_TYPE=stress k6 run performance/k6/tests/login.test.js
TEST_TYPE=spike k6 run performance/k6/tests/login.test.js
```

Variables opcionales:

- `BASE_URL`: URL base a probar (por defecto `https://fakestoreapi.com`).
- `CREDENTIALS_FILE`: ruta del CSV de credenciales (por defecto `../data/credentials.csv` desde `tests/`).

Ejemplo:

```bash
BASE_URL=https://fakestoreapi.com TEST_TYPE=stress k6 run performance/k6/tests/login.test.js
```

## Grafico rapido (sin Grafana)

1) Ejecuta prueba y genera resumen + grafico HTML:

```powershell
powershell -ExecutionPolicy Bypass -File performance/k6/scripts/run_quick_report.ps1
```

2) Se generan estos archivos:
- `performance/k6/reports/summary.json`
- `performance/k6/reports/summary_chart.html`

3) Abre el HTML en el navegador para ver el grafico.

## Grafico temporal estilo VUs vs req/s

Para obtener un grafico similar al de monitoreo (lineas `vus` y `http_reqs/s` en el tiempo):

```powershell
powershell -ExecutionPolicy Bypass -File performance/k6/scripts/run_timeseries_report.ps1
```

Esto genera:
- `performance/k6/reports/timeseries.json`
- `performance/k6/reports/timeseries_chart.html`
