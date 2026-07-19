# 🩸 GlucoLab — App Web

Análisis de riesgo de diabetes a partir de 8 parámetros clínicos, ahora como **aplicación web estática**: funciona 100 % en el navegador, sin servidor, sin Python y sin instalar nada. Lista para publicarse gratis en **GitHub Pages**.

> ⚕ Herramienta educativa y de apoyo. No reemplaza el diagnóstico médico profesional; la decisión clínica corresponde siempre a un profesional de la salud.

## ✨ Características

- **Formulario clínico guiado en 3 bloques** (perfil del paciente → laboratorio clínico → antropometría) con transiciones animadas y un pulso ECG que funciona como barra de progreso.
- **Validación de campos** con rangos clínicos y mensajes claros.
- **Indicador visual de riesgo** (medidor semicircular animado) + **barra de confianza** + categoría de riesgo (bajo / moderado / alto).
- **Consejo personalizado al final del reporte**: la app analiza glucosa, IMC, presión, antecedente familiar y edad para entregar recomendaciones específicas según lo detectado, tanto en pantalla como en el PDF.
- **Historial de análisis** guardado localmente en el dispositivo (nada se envía a internet) con **exportación de informes en PDF** con membrete de laboratorio, tabla de parámetros con rangos de referencia y las recomendaciones.
- **Modo claro / oscuro** (el modo oscuro conserva la identidad "laboratorio de concreto + neón cyan" del proyecto original).
- **Diseño adaptable** a celular, tablet y computadora. Accesible (foco visible, movimiento reducido respetado).
- **4 idiomas:** Español · English · Português · Runasimi (Quechua).
- **Modelo de IA en el navegador:** la máquina de vectores de soporte (SVM lineal) original de scikit-learn fue portada a JavaScript con sus coeficientes exactos. La predicción (positivo/negativo) es idéntica al modelo `diabetes_model.sav`, verificado con la función de decisión del modelo. La barra muestra una **confianza calibrada** derivada de la distancia al hiperplano del SVM (no una probabilidad del modelo original, ya que el SVM se entrenó sin calibración de probabilidad).

## 📁 Estructura

```
gluco-lab-web/
├── index.html                 → página principal
├── css/styles.css             → diseño (temas claro/oscuro, responsive)
├── js/model.js                → modelo SVM (portado de scikit-learn)
├── js/i18n.js                 → traducciones + motor de consejos
├── js/app.js                  → lógica: wizard, validación, historial, PDF
└── js/vendor/jspdf.umd.min.js → generación de PDF (incluida localmente, sin CDN)
```

## 🚀 Publicar en GitHub Pages (5 minutos)

1. Crea una cuenta gratis en [github.com](https://github.com) si aún no tienes.
2. Crea un **repositorio nuevo** llamado, por ejemplo, `gluco-lab` (público).
3. Sube **todos** los archivos y carpetas de este proyecto al repositorio:
   - En la página del repo: **Add file → Upload files** → arrastra todo el contenido de la carpeta → **Commit changes**.
   - Importante: `index.html` debe quedar en la **raíz** del repositorio.
4. Ve a **Settings → Pages** (menú lateral).
5. En **Build and deployment → Source** elige **Deploy from a branch**; en **Branch** elige `main` y carpeta `/ (root)` → **Save**.
6. Espera 1–2 minutos. Tu app quedará pública en:
   ```
   https://TU-USUARIO.github.io/gluco-lab/
   ```
   (GitHub muestra el enlace exacto en esa misma pantalla de Pages.)

Cada vez que subas cambios al repositorio, la página se actualiza sola en unos minutos.

## 💻 Probarla en tu computadora

No requiere instalación: abre `index.html` con doble clic en tu navegador. Para un entorno idéntico al de producción puedes usar un servidor local:

```bash
python -m http.server 8000
# luego abre http://localhost:8000
```

## 🔒 Privacidad

Los datos ingresados y el historial de análisis **nunca salen del dispositivo**: se guardan en el almacenamiento local del navegador. No hay servidor, base de datos externa ni analítica.

## 🧠 Sobre el modelo

Máquina de vectores de soporte (SVM) con kernel lineal, entrenada sobre el conjunto de datos PIMA (768 registros) con 8 variables: número de embarazos, glucosa, presión arterial, grosor de piel, insulina, IMC, función de pedigrí diabético y edad. Los coeficientes y el intercepto fueron extraídos del archivo original `diabetes_model.sav`; la función de decisión se evalúa directamente en JavaScript, por lo que la clasificación es idéntica a la versión en Python. La barra de confianza aplica una transformación logística sobre la distancia con signo al hiperplano, útil como referencia visual de qué tan lejos del umbral cae cada caso.
