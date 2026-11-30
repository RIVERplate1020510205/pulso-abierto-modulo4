
# Pulso Abierto - Módulo 4

## Descripción del proyecto

Pulso Abierto es una aplicación web que permite consultar
los precios de Bitcoin, Ethereum y Solana en dólares (USD),
utilizando la API pública de CoinGecko.

El Módulo 4 comprende la revisión, optimización,
verificación y publicación de la versión final
de la aplicación.

## Aplicación publicada

URL de producción en Vercel:

https://pulso-abierto-modulo4-jet.vercel.app/

## Repositorio GitHub

https://github.com/RIVERplate1020510205/pulso-abierto-modulo4

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Zustand
- React Router
- Zod
- CSS
- Vitest
- React Testing Library
- ESLint
- Git
- GitHub
- Vercel

## Funcionalidades implementadas

- Consulta de precios de criptomonedas.
- Gestión global del estado mediante Zustand.
- Incorporación y eliminación de favoritos.
- Persistencia local selectiva mediante localStorage.
- Filtrado de criptomonedas favoritas.
- Paginación dinámica de resultados.
- Navegación entre Inicio y Consulta.
- Enlaces al detalle individual de criptomonedas.
- Capa de servicios para el acceso a la API.
- Manejo de estados de carga y errores.
- Posibilidad de reintentar una consulta.
- Pruebas automatizadas.
- Publicación en un entorno de producción.

## Estructura del proyecto

- src/components: componentes reutilizables.
- src/pages: páginas de la aplicación.
- src/services: servicios de acceso a la API.
- src/store: gestión global del estado.
- src/schemas: esquemas de validación.
- src/assets: recursos de la aplicación.
- src/App.tsx: componente principal.
- src/main.tsx: punto de entrada.
- vercel.json: configuración de rutas en producción.
- package.json: dependencias y comandos del proyecto.
- README.md: documentación del proyecto.

## Requisitos de instalación

Se requiere tener instalado Node.js y npm.

## Instalación

Clonar el repositorio:

    git clone https://github.com/RIVERplate1020510205/pulso-abierto-modulo4.git

Ingresar a la carpeta del proyecto:

    cd pulso-abierto-modulo4

Instalar las dependencias:

    npm install

## Ejecución en desarrollo

    npm run dev

Abrir en el navegador la dirección local indicada
por la terminal.

## Gestión del estado y persistencia

Se utiliza Zustand para administrar el estado global
de los favoritos.

La persistencia se realiza mediante localStorage,
utilizando la clave pulso-abierto-favoritos.

Esta implementación permite conservar las preferencias
del usuario entre recargas de la aplicación.

## Capa de servicios

El archivo src/services/criptoService.ts centraliza
las consultas a la API de CoinGecko y el manejo
de errores HTTP.

La separación de responsabilidades facilita el
mantenimiento y la reutilización del código.

## Mejoras realizadas en el Módulo 4

- Revisión de los recorridos principales del usuario.
- Verificación de las funcionalidades existentes.
- Revisión de la organización del código.
- Verificación de las pruebas automatizadas.
- Análisis de calidad del código mediante ESLint.
- Compilación de la versión de producción.
- Previsualización local de la aplicación compilada.
- Publicación del código fuente en GitHub.
- Despliegue de la aplicación mediante Vercel.
- Corrección de errores detectados en producción.
- Actualización de la documentación del proyecto.

## Corrección de errores en producción

### Error 404 al recargar una ruta

Durante las verificaciones en Vercel se detectó
un error 404 al recargar la página de consulta.

Para resolverlo se incorporó el archivo vercel.json,
configurando la redirección interna de las rutas
hacia index.html.

Esta configuración permite que React Router
administre la navegación de la aplicación.

La corrección fue publicada en GitHub y desplegada
correctamente en Vercel.

### Corrección del indicador de paginación

Se detectó una inconsistencia visual en el indicador
de páginas al aplicar el filtro de favoritos.

Se modificó la representación del indicador de
paginación en el componente App.tsx.

Posteriormente se realizaron nuevas pruebas,
una compilación y un despliegue en producción.

Se verificó que, al mostrar una única criptomoneda
favorita, el indicador presenta correctamente
el texto Página 1 de 1.

## Pruebas automatizadas

Se implementaron diez pruebas distribuidas
en cuatro archivos:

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

Resultados de la ejecución final verificada:

- Archivos de pruebas aprobados: 4 de 4.
- Pruebas aprobadas: 10 de 10.
- Pruebas fallidas: 0.
- Porcentaje de aprobación: 100%.
- Tiempo de ejecución: 9,23 segundos.

## Verificación de calidad del código

    npm run lint

El análisis mediante ESLint finalizó sin errores
ni advertencias visibles.

## Compilación para producción

    npm run build

La compilación se realizó correctamente,
generando los archivos de producción en la
carpeta dist.

Resultados de la compilación final verificada:

- Módulos transformados: 132.
- Tiempo de compilación: 622 ms.
- Compilación exitosa.

## Previsualización de producción

    npm run preview

Dirección local utilizada:

    http://localhost:4173/

Se verificó el funcionamiento de la aplicación
compilada y la consulta de precios de criptomonedas.

## Control de versiones

Se utilizó Git para gestionar las modificaciones
del proyecto y GitHub como repositorio remoto.

Se registraron las modificaciones mediante commits,
incluyendo las correcciones de rutas y del indicador
de paginación.

## Despliegue en Vercel

El proyecto fue importado desde GitHub utilizando
la configuración correspondiente a Vite.

La aplicación se publicó mediante el plan Hobby
de Vercel.

La integración entre GitHub y Vercel permite
generar nuevos despliegues automáticamente
al actualizar el repositorio.

## Resultados de las verificaciones

| Verificación | Resultado |
| --- | --- |
| Pruebas automatizadas | 10 de 10 aprobadas |
| Compilación | Exitosa |
| ESLint | Sin errores visibles |
| Preview local | Verificado |
| Publicación en GitHub | Exitosa |
| Despliegue en Vercel | Exitoso |
| Consulta de precios | Verificada |
| Incorporación de favoritos | Verificada |
| Filtro de favoritos | Verificado |
| Corrección del error 404 | Verificada |
| Indicador de paginación | Verificado |

## Conclusión

El Módulo 4 permitió consolidar la versión final
de Pulso Abierto mediante la revisión del código,
la ejecución de pruebas automatizadas, el análisis
de calidad y la publicación en producción.

Las diez pruebas automatizadas fueron aprobadas,
la compilación fue exitosa y el análisis mediante
ESLint finalizó sin errores visibles.

Los errores detectados durante las verificaciones
en producción fueron corregidos y las modificaciones
se publicaron mediante GitHub y Vercel.

La aplicación se encuentra disponible en una URL
de producción, con una estructura organizada,
modular y mantenible.

## Autora

María Cecilia Cardozo

Trabajo Práctico N.º 4 - Pulso Abierto

Noviembre de 2026
