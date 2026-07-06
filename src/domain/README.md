# domain

Lógica de negocio pura (sin React) del proyecto: tipos, reglas y helpers.

Mantener este módulo libre de dependencias de UI permite:

- **Reutilizarlo** tanto en componentes como en el BFF (route handlers de Next).
- **Testearlo** de forma aislada y rápida.

Ejemplo de organización:

```
domain/
├─ user/
│  ├─ user.ts        # tipos + helpers puros
│  └─ user.test.ts
└─ index.ts
```
