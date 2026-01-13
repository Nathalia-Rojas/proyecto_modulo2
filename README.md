# 💸 Alke Wallet - Mi Proyecto del Módulo 2

¡Hola! Bienvenido/a a mi repositorio. Este es el proyecto final para el Módulo 2 del Bootcamp: **Fundamentos del desarrollo Front-end**.

La idea era crear una billetera virtual donde pudieras ver tu saldo, "enviar" dinero y simular depósitos. ¡Me esforcé mucho para que quedara ordenado y bonito!

## 🚀 ¿Qué tecnologías usé?

Para armar esto utilicé lo que aprendimos en clase:

* **HTML5:** Para toda la estructura de las páginas.
* **CSS3:** Algunos estilos propios para darle color y personalidad (están en la carpeta `assets/css`).
* **Bootstrap 5:** Me ayudó muchísimo para acomodar las cajas, los botones y que se vea bien en el celular (Responsive).
* **JavaScript y jQuery:** Para hacer que los botones funcionen, sumar el dinero y validar el login.

## 🔐 ¿Cómo probar el proyecto? (Datos de Acceso)

Para entrar a la billetera, necesitas loguearte. Como no tengo base de datos real, configuré este usuario por defecto:

* **Correo:** `usuario@alke.com`
* **Contraseña:** `123456`

> **Nota:** Si pones otros datos, te saldrá un error en rojo.

## 📂 Estructura del Proyecto

Traté de mantener todo súper ordenado como nos pidieron:

* `login.html` -> Es la pantalla principal donde inicias sesión.
* `menu.html` -> Es el "Home" donde ves tu saldo y opciones.
* `assets/` -> Aquí guardé todo lo importante:
    * `js/logic.js` -> Aquí está toda la magia de la programación.
    * `css/styles.css` -> Mis retoques de diseño.

## ✨ Cosas geniales que tiene mi Wallet

1.  **Persistencia de datos:** Usé `localStorage`, así que si depositas dinero, ¡el saldo se guarda de verdad! (al menos en tu navegador). Si recargas la página, tu dinero sigue ahí.
2.  **Validaciones:** No puedes enviar más dinero del que tienes (te avisa si te faltan fondos).
3.  **Diseño:** Usé iconos y colores suaves para que se sienta como una app real.

## 🤓 Lo que aprendí

Con este proyecto practiqué mucho cómo conectar el HTML con JavaScript usando jQuery. Al principio me costó un poco la lógica del saldo, pero logré que se actualizara en todas las pantallas.

---
**Hecho por:** Nathalia Rojas
**Bootcamp:** Desarrollo Full Stack - Alkemy