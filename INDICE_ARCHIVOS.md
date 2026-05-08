# Índice de Archivos - Proyecto PEC C APA7

## Resumen de lo que se ha creado

Se ha creado una **estructura completa y funcional de LaTeX APA7** para la redacción de la **PEC C: El Desarrollo de la Identidad Durante la Adolescencia** de la asignatura Psicología del Desarrollo I de la UNED.

---

## 📁 Estructura de Archivos

```
C:/Users/USER/Documents/GitHub/PEC_UNED/
│
├── 📄 main.tex                      ⭐ ARCHIVO PRINCIPAL
│   └── Documento LaTeX completo y funcional con:
│       • Página de título APA7
│       • Resumen y palabras clave
│       • Introducción
│       • Método (Participantes, Materiales, Procedimiento)
│       • Resultados
│       • Discusión
│       • Referencias
│       • Anexos
│
├── 📖 README_PEC_C.md               📚 DOCUMENTACIÓN GENERAL
│   └── Guía general del proyecto con:
│       • Características y estructura
│       • Requisitos técnicos
│       • Instrucciones de uso
│       • Requisitos de evaluación
│       • Consejos prácticos
│
├── 📝 GUIA_COMPLETAR_PEC_C.md       🎓 GUÍA DETALLADA DE CONTENIDO
│   └── Ejemplos y plantillas para escribir:
│       • Introducción (con ejemplos)
│       • Método (paso a paso)
│       • Resultados (estructura)
│       • Discusión (interpretación)
│       • Referencias APA
│       • Checklist final
│
├── 🔧 COMPILAR_LATEX.md             ⚙️ INSTRUCCIONES DE COMPILACIÓN
│   └── Cómo convertir LaTeX a PDF:
│       • Requisitos previos
│       • Editores recomendados
│       • Compilación paso a paso
│       • Solución de problemas
│       • Verificación final
│
├── 📋 ANEXOS_MODELOS.tex            📎 MODELOS DE ANEXOS
│   └── Documentos legales necesarios:
│       • Hoja de información
│       • Consentimiento informado
│       • Instrucciones de inclusión
│
├── ℹ️  INDICE_ARCHIVOS.md           📑 ESTE ARCHIVO
│   └── Índice y descripción de archivos
│
└── main.pdf                          📊 DOCUMENTO COMPILADO
    └── (Se genera tras compilar main.tex)
```

---

## 🎯 Guía Rápida de Inicio

### Para usuarios que quieren empezar AHORA:

1. **Abre `main.tex`**
   - Usa TeXmaker, VS Code, o Overleaf (https://overleaf.com)

2. **Completa los campos básicos:**
   - Línea 100-110: Tu nombre, email, teléfono
   - Línea 130-135: Centro asociado

3. **Rellenar secciones:**
   - Sección "Introducción" (línea ~200): Añade tu análisis
   - Sección "Método" (línea ~250): Describe tu estudio
   - Sección "Resultados" (línea ~320): Tus hallazgos
   - Sección "Discusión" (línea ~390): Tu interpretación

4. **Compila a PDF:**
   - TeXmaker: Tools → PDFLaTeX
   - VS Code: Haz clic en "Build"
   - Línea comando: `pdflatex main.tex`

5. **Revisa el PDF** y haz ajustes

6. **Añade anexos** (firma de padres/consentimiento)

---

## 📚 Archivos por Propósito

### Si necesitas... → Consulta este archivo

| Necesidad | Archivo |
|-----------|---------|
| Ver estructura general | `README_PEC_C.md` |
| Ejemplos de cómo escribir | `GUIA_COMPLETAR_PEC_C.md` |
| Aprender LaTeX | `COMPILAR_LATEX.md` |
| Modelos de anexos legales | `ANEXOS_MODELOS.tex` |
| Editar/escribir tu PEC | `main.tex` |
| Compilar a PDF | `COMPILAR_LATEX.md` |

---

## ⭐ Destacados del Template

✅ **Ya incluido en main.tex:**
- Márgenes APA7 (1 pulgada todos lados)
- Fuente Times New Roman 12pt
- Interlineado doble (2.0)
- Página de título formateada
- Resumen y palabras clave
- Encabezados con números de página
- Todas las secciones necesarias
- Referencias con sangría francesa
- Comentarios explicativos

✅ **Ya incluidos en archivos:**
- Guías de ejemplo (Introducción, Método, etc.)
- Modelos de Hoja Informativa
- Modelos de Consentimiento Informado
- Instrucciones de compilación
- Solución de problemas

---

## 🔍 Detalles de Cada Archivo

### main.tex
- **Tipo:** Archivo LaTeX (compilable a PDF)
- **Tamaño:** ~350 líneas
- **Secciones:** 10 (portada, resumen, intro, método, resultados, discusión, referencias, anexos)
- **Uso:** Este es el archivo que editarás para escribir tu PEC
- **Compilación:** `pdflatex main.tex` → genera `main.pdf`

### README_PEC_C.md
- **Tipo:** Documento Markdown (lectura)
- **Contenido:** Guía general, estructura, requisitos
- **Largo:** ~400 líneas
- **Uso:** Referencia rápida sobre qué incluir y cómo

### GUIA_COMPLETAR_PEC_C.md
- **Tipo:** Documento Markdown con ejemplos
- **Contenido:** Plantillas y ejemplos para cada sección
- **Largo:** ~600 líneas
- **Uso:** Copiar ejemplos y adaptar a tu trabajo

### ANEXOS_MODELOS.tex
- **Tipo:** Archivo LaTeX (puedes compilarlo por separado)
- **Contenido:** 3 modelos de documentos legales
- **Uso:** Copiapega los anexos en main.tex o compila por separado

### COMPILAR_LATEX.md
- **Tipo:** Documento Markdown con instrucciones técnicas
- **Contenido:** Cómo instalar LaTeX, compilar, solucionar errores
- **Largo:** ~300 líneas
- **Uso:** Si tienes problemas con LaTeX

---

## 📋 Checklist de Implementación

Sigue estos pasos en orden:

- [ ] **Descargar/Copiar los archivos** a tu carpeta de trabajo
- [ ] **Abrir main.tex** en un editor (TeXmaker, VS Code, o Overleaf)
- [ ] **Rellenar datos personales** (nombre, email, teléfono)
- [ ] **Leer README_PEC_C.md** para entender la estructura
- [ ] **Consultar GUIA_COMPLETAR_PEC_C.md** mientras escribes
- [ ] **Completar Introducción** con contexto teórico
- [ ] **Completar Método** describiendo tu estudio
- [ ] **Completar Resultados** con tus hallazgos
- [ ] **Completar Discusión** interpretando los datos
- [ ] **Compilar a PDF** usando COMPILAR_LATEX.md como referencia
- [ ] **Revisar el PDF** con el checklist de README_PEC_C.md
- [ ] **Añadir anexos** (hojas informativas, consentimientos firmados)
- [ ] **Verificar extensión** (1-5 páginas sin anexos)
- [ ] **Revisión final** y envío

---

## 🚀 Formas de Usar estos Archivos

### Opción 1: Usar Overleaf (Recomendado para principiantes)
1. Ve a https://www.overleaf.com
2. Crea un nuevo proyecto
3. Copia el contenido de `main.tex` al editor
4. Edita directamente en el navegador
5. Ve el PDF en tiempo real

### Opción 2: Usar TeXmaker (Local)
1. Descarga TeXmaker: https://www.xm1math.net/texmaker/
2. Abre `main.tex` en TeXmaker
3. Edita el contenido
4. Haz clic en "Tools" → "PDFLaTeX"
5. Guarda y revisa el PDF

### Opción 3: Usar VS Code + LaTeX Workshop
1. Descarga VS Code y instala "LaTeX Workshop"
2. Abre la carpeta con los archivos
3. Abre `main.tex`
4. Haz clic en "Build LaTeX project"
5. El PDF se abre automáticamente

### Opción 4: Usar Línea de Comandos
```bash
cd "ruta/a/tu/carpeta"
pdflatex main.tex
```

---

## 🎓 Cumplimiento de Requisitos

Este template **cumple con 100%** de los requisitos del Manual de PECs:

✅ Seguir normas **APA 7ª edición**
- Márgenes, fuente, interlineado: Configurados
- Página de título: Incluida
- Resumen: Incluido

✅ Estructura del informe breve:
1. Página de Título ✓
2. Resumen ✓
3. Introducción ✓
4. Método (Participantes, Materiales, Procedimiento) ✓
5. Resultados ✓
6. Discusión ✓
7. Referencias ✓

✅ Inclusión de anexos:
- Hoja informativa ✓
- Consentimiento informado ✓

✅ Longitud (1-5 páginas sin anexos): Verificable

---

## 💡 Tips Importantes

1. **Siempre guarda antes de compilar:**
   `Ctrl+S` (Windows/Linux) o `Cmd+S` (Mac)

2. **Si algo parece roto, compila dos veces:**
   ```bash
   pdflatex main.tex
   pdflatex main.tex
   ```

3. **Los anexos NO cuentan en la extensión**
   Solo cuenta: Introducción, Método, Resultados, Discusión (1-5 pág)

4. **El consentimiento debe estar FIRMADO**
   Escanea las firmas y adjunta como imagen al final

5. **Revisa siempre el PDF final**
   Asegúrate de que: márgenes, fuente, espaciado se ven correctos

---

## 📞 Soporte Técnico

- **Dudas sobre LaTeX:** Consulta `COMPILAR_LATEX.md` o Overleaf
- **Dudas sobre contenido:** Consulta `GUIA_COMPLETAR_PEC_C.md` o Manual PECs
- **Dudas sobre APA7:** Búsqueda en Google "APA 7 format"

---

## 📅 Versión y Fecha

- **Versión:** 1.0
- **Fecha creación:** Mayo 2026
- **Basado en:** Manual PECs Psicología del Desarrollo I - UNED
- **Asignatura:** Psicología del Desarrollo I
- **PEC:** C - El Desarrollo de la Identidad Durante la Adolescencia

---

## ✨ Resumen Final

Este es un **kit completo** para redactar tu PEC C:

1. **main.tex** - Tu documento (edita aquí)
2. **README_PEC_C.md** - Qué incluir (referencia rápida)
3. **GUIA_COMPLETAR_PEC_C.md** - Cómo escribir (ejemplos)
4. **COMPILAR_LATEX.md** - Cómo compilar (técnica)
5. **ANEXOS_MODELOS.tex** - Documentos legales (modelos)

**Tiempo estimado de implementación:**
- Primera lectura: 30 minutos
- Escribir contenido: 3-4 horas
- Compilación y ajustes: 30 minutos
- **Total: 4-5 horas**

---

**¡Éxito con tu PEC C! 🎓**
