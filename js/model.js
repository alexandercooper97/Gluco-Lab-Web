/* GlucoLab — SVM lineal portado desde scikit-learn (SVC kernel='linear').
   Coeficientes extraídos de saved_models/diabetes_model.sav.
   Orden de variables (el mismo que la app original):
   [pregnancies, glucose, bloodPressure, skinThickness, insulin, bmi, dpf, age] */
"use strict";

const GLUCO_MODEL = {
  coef: [
    0.08711652352326382,   // pregnancies
    0.032064109331258805,  // glucose
    -0.011519129438966047, // bloodPressure
    0.00023438574589818018,// skinThickness
    -0.0015798939111846266,// insulin
    0.07903335685210777,   // bmi
    0.7290042067771869,    // dpf
    0.006816209354383318   // age
  ],
  intercept: -7.130816847807316,

  /** Función de decisión del SVM (distancia con signo al hiperplano). */
  decision(x) {
    let d = this.intercept;
    for (let i = 0; i < 8; i++) d += this.coef[i] * x[i];
    return d;
  },

  /** Predicción idéntica a scikit-learn: signo de la función de decisión.
      La "confianza" es una calibración logística de la distancia al margen
      (no es una probabilidad del modelo original, sino una estimación de
      confianza monótona para la barra visual). */
  predict(x) {
    if (!Array.isArray(x) || x.length !== 8) {
      throw new Error("Se esperan exactamente 8 parámetros clínicos.");
    }
    const d = this.decision(x);
    const confidence = 1 / (1 + Math.exp(-d)); // sigmoide sobre la distancia
    return { prediction: d >= 0 ? 1 : 0, confidence, decision: d };
  }
};

if (typeof module !== "undefined") module.exports = GLUCO_MODEL;
