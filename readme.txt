================================================================================
             INSTRUCCIONES DE EJECUCION - FAKESTOREAPI LOGIN
                     Prueba de performance con k6
================================================================================

REQUISITOS PREVIOS:
-------------------
1. k6 0.45+ instalado (o una version compatible)
2. Terminal PowerShell o CMD disponible
3. Acceso al proyecto desde la raiz del repositorio


PASO 1: PREPARAR EL ENTORNO
---------------------------
1. Abre una terminal en la raiz del proyecto
2. Si no tienes k6 instalado, sigue la guia oficial:
   https://k6.io/docs/get-started/installation/


PASO 2: EJECUTAR LOS TESTS
--------------------------
Opcion A - Ejecucion principal (RECOMENDADO):
   k6 run performance/k6/tests/login.test.js

Opcion B - Perfil de carga base:
   TEST_TYPE=load k6 run performance/k6/tests/login.test.js

Opcion C - Perfil de stress:
   TEST_TYPE=stress k6 run performance/k6/tests/login.test.js

Opcion D - Perfil spike:
   TEST_TYPE=spike k6 run performance/k6/tests/login.test.js


PASO 3: CONFIGURAR VARIABLES OPCIONALES
---------------------------------------
Puedes personalizar la ejecucion con estas variables:

BASE_URL
   URL base del API
   Valor por defecto: https://fakestoreapi.com

CREDENTIALS_FILE
   Ruta del CSV a utilizar
   Valor por defecto: ../data/credentials.csv desde `tests/`


NOTAS IMPORTANTES:
-----------------
1. El test principal se encuentra en `performance/k6/tests/login.test.js`
2. `k6_login_test.js` se mantiene por compatibilidad
3. Si ya utilizabas este comando, seguira funcionando:
   k6 run k6_login_test.js


ESTRUCTURA DEL PROYECTO:
------------------------
performance/
`-- k6/
    |-- tests/
    |   `-- login.test.js
    |-- config/
    |   |-- profiles.js
    |   `-- thresholds.js
    |-- lib/
    |   `-- credentials.js
    |-- data/
    |   `-- credentials.csv
    `-- README.md

k6_login_test.js - Punto de entrada de compatibilidad


INFORMACION TECNICA:
--------------------
Herramienta principal: k6
Version recomendada: 0.45+
Escenario cubierto: Login en FakeStoreApi
Perfiles soportados: load, stress, spike
