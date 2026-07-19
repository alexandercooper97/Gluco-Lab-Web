/* GlucoLab — traducciones (Español · English · Português · Runasimi) */
"use strict";

const LANGS = { es: "Español", en: "English", pt: "Português", qu: "Runasimi" };

const I18N = {
  tag:      { es: "LABORATORIO DE PREDICCIÓN METABÓLICA", en: "METABOLIC PREDICTION LABORATORY", pt: "LABORATÓRIO DE PREVISÃO METABÓLICA", qu: "MISK'I UNQUY QHAWANA WASI" },
  title:    { es: "Predicción de Diabetes", en: "Diabetes Prediction", pt: "Previsão de Diabetes", qu: "Misk'i Unquy Ñawpariqsiy" },
  subtitle: { es: "Modelo de máquinas de vectores de soporte (SVM) entrenado con 768 registros clínicos. Complete los 8 parámetros y ejecute el análisis.", en: "Support vector machine (SVM) model trained on 768 clinical records. Complete the 8 parameters and run the analysis.", pt: "Modelo de máquinas de vetores de suporte (SVM) treinado com 768 registros clínicos. Complete os 8 parâmetros e execute a análise.", qu: "SVM modeloqa 768 hampina willakuywan yachachisqam. 8 tupukunata hunt'aspa qhawayta qallariy." },

  nav_eval:    { es: "Análisis", en: "Analysis", pt: "Análise", qu: "Qhaway" },
  nav_history: { es: "Historial", en: "History", pt: "Histórico", qu: "Ñawpaqkuna" },

  b1: { es: "Perfil del paciente", en: "Patient profile", pt: "Perfil do paciente", qu: "Runamanta" },
  b2: { es: "Laboratorio clínico", en: "Clinical laboratory", pt: "Laboratório clínico", qu: "Tupuykuna" },
  b3: { es: "Antropometría", en: "Anthropometry", pt: "Antropometria", qu: "Kurku tupuy" },

  pname:    { es: "Nombre del paciente", en: "Patient name", pt: "Nome do paciente", qu: "Unquq runaq sutin" },
  pid:      { es: "Documento / N.º de historia", en: "ID / Record number", pt: "Documento / N.º de prontuário", qu: "Documento yupay" },
  optional: { es: "opcional", en: "optional", pt: "opcional", qu: "munaspa" },

  pregnancies: { es: "N.º de embarazos", en: "Number of pregnancies", pt: "N.º de gestações", qu: "Wachasqakuna yupay" },
  age:     { es: "Edad (años)", en: "Age (years)", pt: "Idade (anos)", qu: "Wata" },
  glucose: { es: "Glucosa (mg/dL)", en: "Glucose (mg/dL)", pt: "Glicose (mg/dL)", qu: "Glucosa (mg/dL)" },
  bp:      { es: "Presión arterial (mm Hg)", en: "Blood pressure (mm Hg)", pt: "Pressão arterial (mm Hg)", qu: "Yawar ñit'iy (mm Hg)" },
  insulin: { es: "Insulina (μU/mL)", en: "Insulin (μU/mL)", pt: "Insulina (μU/mL)", qu: "Insulina (μU/mL)" },
  dpf:     { es: "Función de pedigrí diabético", en: "Diabetes pedigree function", pt: "Função de pedigree de diabetes", qu: "Ayllu misk'i unquy tupu" },
  skin:    { es: "Grosor de piel (mm)", en: "Skin thickness (mm)", pt: "Espessura da pele (mm)", qu: "Qara rakhu kay (mm)" },
  bmi:     { es: "IMC (kg/m²)", en: "BMI (kg/m²)", pt: "IMC (kg/m²)", qu: "IMC (kg/m²)" },

  next:    { es: "Siguiente", en: "Next", pt: "Avançar", qu: "Qatiq" },
  back:    { es: "Atrás", en: "Back", pt: "Voltar", qu: "Kutiy" },
  btn:     { es: "Ejecutar análisis", en: "Run analysis", pt: "Executar análise", qu: "Qhawayta qallariy" },
  step_of: { es: "Bloque {a} de {b}", en: "Block {a} of {b}", pt: "Bloco {a} de {b}", qu: "{a} / {b} bloque" },

  err_required: { es: "Complete este campo.", en: "This field is required.", pt: "Preencha este campo.", qu: "Kayta hunt'ay." },
  err_range:    { es: "Ingrese un valor entre {min} y {max}.", en: "Enter a value between {min} and {max}.", pt: "Insira um valor entre {min} e {max}.", qu: "{min} – {max} chawpipi churay." },
  err_step:     { es: "Revise los campos marcados antes de continuar.", en: "Review the highlighted fields before continuing.", pt: "Revise os campos destacados antes de continuar.", qu: "Pantasqa tupukunata qhaway." },

  res_title: { es: "Resultado del análisis", en: "Analysis result", pt: "Resultado da análise", qu: "Qhawaypa ruwasqan" },
  pos_t:  { es: "Riesgo de diabetes detectado", en: "Diabetes risk detected", pt: "Risco de diabetes detectado", qu: "Misk'i unquy tarisqa" },
  neg_t:  { es: "Sin riesgo de diabetes detectado", en: "No diabetes risk detected", pt: "Sem risco de diabetes detectado", qu: "Mana misk'i unquy tarisqachu" },
  pos_b:  { es: "Los parámetros ingresados son compatibles con diabetes. Se recomienda evaluación médica con pruebas de laboratorio confirmatorias.", en: "The entered parameters are compatible with diabetes. Medical evaluation with confirmatory laboratory tests is recommended.", pt: "Os parâmetros inseridos são compatíveis com diabetes. Recomenda-se avaliação médica com exames laboratoriais confirmatórios.", qu: "Qusqayki tupukunaqa misk'i unquywanmi tupan. Hampiqman riyta munachiyku." },
  neg_b:  { es: "Los parámetros ingresados no muestran indicadores de diabetes según el modelo. Mantenga hábitos saludables y controles periódicos.", en: "The entered parameters show no diabetes indicators according to the model. Maintain healthy habits and regular check-ups.", pt: "Os parâmetros inseridos não mostram indicadores de diabetes segundo o modelo. Mantenha hábitos saudáveis e exames periódicos.", qu: "Qusqayki tupukunaqa mana misk'i unquyta rikuchinchu. Allin kawsayta apay, sapa kuti qhawachikuy." },
  confidence: { es: "Confianza estimada del modelo", en: "Estimated model confidence", pt: "Confiança estimada do modelo", qu: "Modelop yupaychayninkuna" },
  risk_low:  { es: "Riesgo bajo", en: "Low risk", pt: "Risco baixo", qu: "Pisi" },
  risk_mod:  { es: "Riesgo moderado", en: "Moderate risk", pt: "Risco moderado", qu: "Chawpi" },
  risk_high: { es: "Riesgo alto", en: "High risk", pt: "Risco alto", qu: "Hatun" },
  saved_note:{ es: "Análisis guardado en el historial de este dispositivo.", en: "Analysis saved to this device's history.", pt: "Análise salva no histórico deste dispositivo.", qu: "Kay qhawayqa waqaychasqam." },

  advice_title: { es: "Recomendación personalizada", en: "Personalized recommendation", pt: "Recomendação personalizada", qu: "Yuyaychay" },

  pdf_btn:   { es: "Descargar informe PDF", en: "Download PDF report", pt: "Baixar relatório PDF", qu: "PDF informe" },
  new_eval:  { es: "Nuevo análisis", en: "New analysis", pt: "Nova análise", qu: "Musuq qhaway" },

  hist_title: { es: "Historial de análisis", en: "Analysis history", pt: "Histórico de análises", qu: "Ñawpaq qhawaykuna" },
  hist_sub:   { es: "Los registros se guardan únicamente en este dispositivo (no se envían a ningún servidor).", en: "Records are stored only on this device (nothing is sent to any server).", pt: "Os registros ficam apenas neste dispositivo (nada é enviado a servidores).", qu: "Willakuykunaqa kay aparatollapim waqaychasqa." },
  hist_empty: { es: "Aún no hay análisis guardados. Complete un análisis para verlo aquí.", en: "No saved analyses yet. Complete an analysis to see it here.", pt: "Ainda não há análises salvas. Complete uma análise para vê-la aqui.", qu: "Manaraq qhawaykuna kanchu." },
  hist_anon:  { es: "Paciente sin nombre", en: "Unnamed patient", pt: "Paciente sem nome", qu: "Mana sutiyuq" },
  delete:     { es: "Eliminar", en: "Delete", pt: "Excluir", qu: "Pichay" },
  clear_all:  { es: "Vaciar historial", en: "Clear history", pt: "Limpar histórico", qu: "Llapanta pichay" },
  confirm_clear: { es: "¿Eliminar todos los análisis guardados? Esta acción no se puede deshacer.", en: "Delete all saved analyses? This cannot be undone.", pt: "Excluir todas as análises salvas? Isso não pode ser desfeito.", qu: "¿Llapan qhawaykunata pichayta munankichu?" },
  confirm_del:   { es: "¿Eliminar este análisis?", en: "Delete this analysis?", pt: "Excluir esta análise?", qu: "¿Kay qhawayta pichayta munankichu?" },

  pdf_report:  { es: "INFORME DE ANÁLISIS DE RIESGO DE DIABETES", en: "DIABETES RISK ANALYSIS REPORT", pt: "RELATÓRIO DE ANÁLISE DE RISCO DE DIABETES", qu: "MISK'I UNQUY QHAWAY INFORME" },
  pdf_date:    { es: "Fecha del análisis", en: "Analysis date", pt: "Data da análise", qu: "P'unchaw" },
  pdf_patient: { es: "Paciente", en: "Patient", pt: "Paciente", qu: "Unquq runa" },
  pdf_doc:     { es: "Documento", en: "ID", pt: "Documento", qu: "Documento" },
  pdf_param:   { es: "Parámetro clínico", en: "Clinical parameter", pt: "Parâmetro clínico", qu: "Tupuy" },
  pdf_val:     { es: "Valor", en: "Value", pt: "Valor", qu: "Chanin" },
  pdf_ref:     { es: "Referencia", en: "Reference", pt: "Referência", qu: "Referencia" },
  pdf_result:  { es: "Resultado del modelo", en: "Model result", pt: "Resultado do modelo", qu: "Modelop ruwasqan" },
  pdf_advice:  { es: "Recomendación", en: "Recommendation", pt: "Recomendação", qu: "Yuyaychay" },
  pdf_err:     { es: "No se pudo generar el PDF. Verifique su conexión a internet y vuelva a intentarlo.", en: "The PDF could not be generated. Check your internet connection and try again.", pt: "Não foi possível gerar o PDF. Verifique sua conexão e tente novamente.", qu: "PDF mana ruwakuyta atinchu." },

  theme:  { es: "Cambiar modo claro/oscuro", en: "Toggle light/dark mode", pt: "Alternar modo claro/escuro", qu: "K'anchay / tuta" },
  disclaimer: { es: "Herramienta educativa y de apoyo: no reemplaza el diagnóstico médico profesional. La decisión clínica corresponde siempre a un profesional de la salud.", en: "Educational and supportive tool: it does not replace professional medical diagnosis. Clinical decisions always belong to a health professional.", pt: "Ferramenta educativa e de apoio: não substitui o diagnóstico médico profissional. A decisão clínica cabe sempre a um profissional de saúde.", qu: "Yachanapaqllam, manam hampiqpa qhawayninta rantinchu. Hampiq runaman riy." }
};

/* ---------------------------------------------------- motor de consejos --- */
/* Cada consejo se activa según los valores clínicos ingresados.
   Umbrales orientativos de referencia general (no sustituyen criterio médico). */
const ADVICE = {
  glucose_high: {
    es: "La glucosa está elevada (≥126 mg/dL en ayunas sugiere diabetes). Prioriza una prueba de HbA1c y reduce azúcares simples y bebidas azucaradas.",
    en: "Glucose is elevated (fasting ≥126 mg/dL suggests diabetes). Prioritize an HbA1c test and reduce simple sugars and sugary drinks.",
    pt: "A glicose está elevada (jejum ≥126 mg/dL sugere diabetes). Priorize um exame de HbA1c e reduza açúcares simples e bebidas açucaradas.",
    qu: "Glucosaqa achkam (≥126 mg/dL). HbA1c tupuyta ruray, misk'ikunatapas pisiyachiy."
  },
  glucose_pre: {
    es: "La glucosa está en rango de prediabetes (100–125 mg/dL en ayunas). Ajustar dieta y actividad física ahora puede revertir la tendencia.",
    en: "Glucose is in the prediabetes range (fasting 100–125 mg/dL). Adjusting diet and physical activity now can reverse the trend.",
    pt: "A glicose está na faixa de pré-diabetes (jejum 100–125 mg/dL). Ajustar dieta e atividade física agora pode reverter a tendência.",
    qu: "Glucosaqa prediabetes ukhupim (100–125 mg/dL). Mikhuyta, kallpachakuytawan allichaspa kutichinallapaqmi."
  },
  bmi_obese: {
    es: "El IMC indica obesidad (≥30). Una pérdida del 5–10 % del peso mejora de forma notable la sensibilidad a la insulina.",
    en: "BMI indicates obesity (≥30). Losing 5–10% of body weight markedly improves insulin sensitivity.",
    pt: "O IMC indica obesidade (≥30). Perder 5–10% do peso melhora nitidamente a sensibilidade à insulina.",
    qu: "IMCqa obesidadta rikuchin (≥30). 5–10 % llasaq pisiyachiyqa insulinawan allinmi."
  },
  bmi_over: {
    es: "El IMC indica sobrepeso (25–29.9). Actividad física regular y una alimentación equilibrada ayudan a prevenir la diabetes tipo 2.",
    en: "BMI indicates overweight (25–29.9). Regular physical activity and balanced eating help prevent type 2 diabetes.",
    pt: "O IMC indica sobrepeso (25–29,9). Atividade física regular e alimentação equilibrada ajudam a prevenir diabetes tipo 2.",
    qu: "IMCqa sobrepesota rikuchin (25–29.9). Sapa p'unchaw kallpachakuywan, allin mikhuywan hark'anapaqmi."
  },
  bp_high: {
    es: "La presión arterial es alta (≥130 mm Hg). La hipertensión suele acompañar a la diabetes; conviene controlarla y reducir la sal.",
    en: "Blood pressure is high (≥130 mm Hg). Hypertension often accompanies diabetes; monitor it and reduce salt intake.",
    pt: "A pressão arterial está alta (≥130 mm Hg). A hipertensão costuma acompanhar a diabetes; monitore-a e reduza o sal.",
    qu: "Yawar ñit'iyqa achkam (≥130 mm Hg). Kachita pisiyachiy, sapa kuti qhaway."
  },
  dpf_high: {
    es: "El antecedente familiar es significativo. Con historia de diabetes en la familia, los controles preventivos deben ser más frecuentes.",
    en: "The family history is significant. With diabetes in the family, preventive check-ups should be more frequent.",
    pt: "O histórico familiar é significativo. Com diabetes na família, os exames preventivos devem ser mais frequentes.",
    qu: "Ayllupi misk'i unquy kaptinqa, aswan kutita qhawachikuna."
  },
  age_high: {
    es: "A partir de los 45 años aumenta el riesgo metabólico. Se recomienda tamizaje de glucosa al menos una vez al año.",
    en: "Metabolic risk rises after age 45. Annual glucose screening is recommended.",
    pt: "O risco metabólico aumenta após os 45 anos. Recomenda-se triagem de glicose ao menos uma vez ao ano.",
    qu: "45 watamanta riskuqa wiñan. Sapa wata glucosa tupuyta ruray."
  },
  ok_pos: {
    es: "Acude a una consulta médica para confirmar el resultado con pruebas de laboratorio y definir un plan de seguimiento.",
    en: "See a doctor to confirm the result with laboratory tests and define a follow-up plan.",
    pt: "Procure um médico para confirmar o resultado com exames e definir um plano de acompanhamento.",
    qu: "Hampiqman riy, laboratorio tupuywan takyachinapaq."
  },
  ok_neg: {
    es: "Tus parámetros se ven dentro de rangos favorables. Mantén una dieta equilibrada, actividad física regular y controles anuales.",
    en: "Your parameters look within favorable ranges. Keep a balanced diet, regular physical activity and annual check-ups.",
    pt: "Seus parâmetros estão em faixas favoráveis. Mantenha dieta equilibrada, atividade física regular e exames anuais.",
    qu: "Tupukunaykiqa allinmi. Allin mikhuywan, kallpachakuywan sapa wata qhawachikuy."
  }
};

/* Rangos de referencia mostrados en el PDF (texto por parámetro) */
const REF = {
  pregnancies: "—", age: "—",
  glucose: "70–99", bp: "< 120", insulin: "16–166",
  dpf: "< 0.5", skin: "10–40", bmi: "18.5–24.9"
};

function tr(key, lang, vars) {
  const entry = I18N[key] || {};
  let s = entry[lang] || entry.es || key;
  if (vars) for (const k in vars) s = s.replaceAll("{" + k + "}", vars[k]);
  return s;
}

function adviceKey(key, lang) {
  const e = ADVICE[key] || {};
  return e[lang] || e.es || "";
}

/* Genera hasta 3 consejos priorizados a partir de los valores clínicos. */
function buildAdvice(v, prediction, lang) {
  const tips = [];
  if (v.glucose >= 126) tips.push(adviceKey("glucose_high", lang));
  else if (v.glucose >= 100) tips.push(adviceKey("glucose_pre", lang));
  if (v.bmi >= 30) tips.push(adviceKey("bmi_obese", lang));
  else if (v.bmi >= 25) tips.push(adviceKey("bmi_over", lang));
  if (v.bp >= 130) tips.push(adviceKey("bp_high", lang));
  if (v.dpf >= 0.6) tips.push(adviceKey("dpf_high", lang));
  if (v.age >= 45) tips.push(adviceKey("age_high", lang));

  const capped = tips.slice(0, 3);
  // consejo de cierre según el resultado
  capped.push(adviceKey(prediction === 1 ? "ok_pos" : "ok_neg", lang));
  return capped;
}
