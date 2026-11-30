# Pulso Abierto - Módulo 3

## Descripción del proyecto

Pulso Abierto es una aplicación web que permite consultar
los precios de Bitcoin, Ethereum y Solana en dólares (USD),
utilizando la API de CoinGecko.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Zustand
- React Router
- CSS
- Vitest
- React Testing Library

## Funcionalidades implementadas

- Consulta de precios de criptomonedas.
- Gestión global del estado mediante Zustand.
- Incorporación y eliminación de favoritos.
- Persistencia local selectiva mediante localStorage.
- Filtrado de criptomonedas.
- Paginación de resultados.
- Navegación entre Inicio y Consulta.
- Capa de servicios para el acceso a la API.
- Manejo de estados de carga y errores.
- Posibilidad de reintentar una consulta.
- Pruebas automatizadas.

## Instalación

Se requiere Node.js y npm.

Desde la terminal, dentro de la carpeta del proyecto,
ejecutar:

    npm install

## Ejecución de la aplicación

    npm run dev

Abrir en el navegador la dirección local indicada
por la terminal.

## Gestión del estado y persistencia

Se utiliza Zustand para administrar el estado global
de los favoritos.

La persistencia se realiza mediante localStorage,
utilizando la clave pulso-abierto-favoritos.

## Capa de servicios

El archivo src/services/criptoService.ts centraliza
las consultas a la API de CoinGecko y el manejo
de errores HTTP.

## Pruebas automatizadas

Se implementaron diez pruebas distribuidas en cuatro
archivos:

- favoritosStore.test.ts: 3 pruebas.
- BotonFavorito.test.tsx: 1 prueba.
- criptoService.test.ts: 3 pruebas.
- App.test.tsx: 3 pruebas.

Las pruebas verifican:

- Estado inicial de favoritos.
- Incorporación y eliminación de favoritos.
- Comportamiento y accesibilidad del botón de favoritos.
- Respuesta exitosa de la API.
- Respuesta sin datos.
- Manejo de errores HTTP.
- Consulta de precios.
- Manejo de errores y reintentos.

Para ejecutar las pruebas:

    npm test

Resultados obtenidos en la ejecución verificada:

- Archivos de pruebas aprobados: 4 de 4.
- Pruebas aprobadas: 10 de 10.
- Porcentaje de aprobación: 100%.

## Compilación para producción

    npm run build

La compilación se realizó correctamente, sin errores,
generando los archivos de producción en la carpeta dist.

## Conclusión

El Módulo 3 incorpora mejoras en la arquitectura,
la gestión del estado, la persistencia de datos y
la experiencia del usuario, logrando una aplicación
más organizada, modular y mantenible.

Las diez pruebas automatizadas ejecutadas fueron
aprobadas y la compilación final fue exitosa.

## Autora

María Cecilia Cardozo

Trabajo Práctico N.º 3 - Pulso Abierto
Noviembre de 2026