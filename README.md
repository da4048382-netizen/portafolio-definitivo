# Proyecto Angular con GitHub Pages

Este proyecto es una migración de React a Angular, manteniendo la misma funcionalidad y apariencia.

## Características

- Implementado con Angular 17
- Estilizado con Tailwind CSS
- Configurado para despliegue automático en GitHub Pages

## Estructura del Proyecto

- **Componentes**: Header, Footer
- **Páginas**: Home, About, Projects, Contact

## Despliegue en GitHub Pages

El proyecto está configurado para desplegarse automáticamente en GitHub Pages cuando se hace push a la rama main.

## Development server

Para iniciar el servidor de desarrollo local:

```bash
ng serve
```

Una vez que el servidor esté en funcionamiento, abre tu navegador y navega a `http://localhost:4200/`. La aplicación se recargará automáticamente cuando modifiques cualquiera de los archivos fuente.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building para GitHub Pages

Para construir el proyecto para GitHub Pages:

```bash
ng build --base-href=/semillero-definitivo/
```

Esto compilará tu proyecto y almacenará los artefactos de construcción en el directorio `dist/`. La configuración de GitHub Actions desplegará automáticamente estos archivos en GitHub Pages.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
