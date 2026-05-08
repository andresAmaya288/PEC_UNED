# Cómo Compilar tu Documento LaTeX APA7

## Requisitos Previos

Antes de compilar, necesitas tener instalado:

### Windows
- **MiKTeX** (https://miktex.org) O
- **TeX Live** (https://tug.org/texlive)

### macOS
- **MacTeX** (https://tug.org/mactex)

### Linux
```bash
sudo apt-get install texlive texlive-latex-extra
```

## Editores Recomendados

### Opción 1: Overleaf (En línea, gratis)
- Sitio: https://www.overleaf.com
- No requiere instalación
- Compilación automática
- Perfecto si tienes dudas

**Cómo usar:**
1. Ve a https://www.overleaf.com
2. Haz clic en "New Project" → "Blank Project"
3. Copia el contenido de `main.tex`
4. Pega en el editor de Overleaf
5. Verás el PDF compilado automáticamente a la derecha

### Opción 2: TeXmaker (Escritorio)
- Descarga: https://www.xm1math.net/texmaker/
- Software de código abierto
- Funciona en Windows, macOS, Linux

**Cómo compilar en TeXmaker:**
1. Abre `main.tex` en TeXmaker
2. Haz clic en "Tools" → "PDFLaTeX"
3. Verás el PDF generado
4. Si hay errores de referencias, haz clic nuevamente en "PDFLaTeX"

### Opción 3: VS Code + LaTeX Workshop
- Descarga VS Code: https://code.visualstudio.com
- Instala la extensión "LaTeX Workshop"
- Abre `main.tex`
- Haz clic en "Build LaTeX project"

### Opción 4: Línea de Comandos (Terminal/PowerShell)

Navega a la carpeta con tus archivos:
```bash
cd "C:\Users\USER\Documents\GitHub\PEC_UNED"
```

Compila con:
```bash
pdflatex main.tex
```

## Proceso de Compilación Paso a Paso

### Primer intento (compilación básica):
```bash
pdflatex main.tex
```
Esto genera `main.pdf`

### Si tienes referencias (Bibliografía):
1. Compila LaTeX:
```bash
pdflatex main.tex
```

2. Compila bibliografía:
```bash
bibtex main.aux
```

3. Compila LaTeX dos veces más:
```bash
pdflatex main.tex
pdflatex main.tex
```

**Por qué dos veces?** LaTeX necesita dos pasadas para actualizar correctamente las referencias cruzadas.

## Archivos Generados

Después de compilar, se crean varios archivos:

- `main.pdf` - **Este es el archivo que quieres** (tu documento final)
- `main.aux` - Fichero auxiliar (no necesitas editarlo)
- `main.log` - Registro de compilación (para diagnosticar errores)
- `main.out` - Información para el índice
- Otros archivos auxiliares

**Puedes eliminar todos excepto `main.pdf` y `main.tex` si lo deseas.**

## Solución de Problemas

### Error: "pdflatex: command not found"
**Solución:** MiKTeX no está instalado o no está en el PATH
- Instala MiKTeX: https://miktex.org
- O usa Overleaf (en línea)

### Error: "LaTeX Error: File `apacite.sty' not found"
**Solución:** Falta el package `apacite`
- En Overleaf: se instala automáticamente
- En local: en MiKTeX, ve a Settings → Packages → busca "apacite"

### El PDF se ve extraño (fuente incorrecta, espacios raros)
**Solución:** Ejecuta dos veces:
```bash
pdflatex main.tex
pdflatex main.tex
```

### Las referencias no aparecen
**Solución:** Ejecuta el ciclo completo:
```bash
pdflatex main.tex
bibtex main.aux
pdflatex main.tex
pdflatex main.tex
```

### "Overfull hbox" warnings
**Sobre qué es:** Algunas líneas son demasiado largas. No es un error grave, pero afecta el formato
**Solución:** Edita el texto para que sea más conciso

## Flujo de Trabajo Recomendado

```
1. Abre main.tex en tu editor
   ↓
2. Edita el contenido (Introducción, Método, etc.)
   ↓
3. Guarda el archivo (Ctrl+S / Cmd+S)
   ↓
4. Compila (PDFLaTeX)
   ↓
5. Revisa el PDF en la sección de vista previa
   ↓
6. ¿Looks bien? → Continúa
   ¿Hay errores? → Vuelve al paso 2
```

## Verificación Final Antes de Entregar

Revisa en tu PDF:

- [ ] **Página de Título**: Correctamente formateada con todos los datos
- [ ] **Resumen**: Aparece después de la portada
- [ ] **Números de página**: Aparecen en la esquina superior derecha
- [ ] **Interlineado**: Líneas espaciadas (doble espaciado)
- [ ] **Fuente**: Times New Roman en todo el documento
- [ ] **Márgenes**: Aproximadamente 1 pulgada en todos los lados
- [ ] **Encabezados**: "PEC C: IDENTIDAD EN LA ADOLESCENCIA" en la parte superior
- [ ] **Secciones**: Introducción, Método, Resultados, Discusión, Referencias
- [ ] **Referencias**: Con sangría francesa correcta
- [ ] **Anexos**: Hoja informativa y consentimiento informado firmado
- [ ] **Extensión**: 1-5 páginas (sin contar portada, resumen, referencias, anexos)

## Optimización del Documento

### Si el documento es muy largo:
- Reduce figuras/tablas
- Condensa el texto en la discusión
- Elimina párrafos redundantes

### Si es muy corto:
- Desarrolla más la introducción
- Detalla mejor el método
- Profundiza en la discusión

## Exportar a Diferentes Formatos

### PDF (recomendado):
El LaTeX genera automáticamente PDF. Este es el formato más compatible.

### Word (.docx):
Si necesitas entregar en Word:
1. En Overleaf: botón "Download" → "PDF"
2. Usa una herramienta online para convertir PDF a Word (no es exacto)
3. O abre el PDF en Word y guarda como `.docx`

**Nota:** Al convertir pierde parte del formato APA

## Tips Profesionales

1. **Nombra tus archivos consistentemente:**
   ```
   PEC_C_APA7_main.tex (en lugar de document.tex)
   PEC_C_final.pdf
   ```

2. **Mantén copias de seguridad:**
   ```
   PEC_C_v1.tex
   PEC_C_v2_final.tex
   PEC_C_ENTREGADO.tex
   ```

3. **Usa comentarios en tu código LaTeX:**
   ```latex
   % TODO: Completar esta sección
   % Aquí iría el análisis de resultados
   ```

4. **Compila frecuentemente** mientras escribes, así ves errores rápidamente

## Comandos Útiles en LaTeX

```latex
% Salto de página
\newpage

% Título de sección
\section{Nombre}

% Subtítulo
\subsection{Nombre}

% Negrita
\textbf{texto}

% Cursiva
\textit{texto}

% Subrayado
\underline{texto}

% Nota al pie
texto\footnote{contenido de la nota}

% Cita inline
\cite{clave}
```

## Recursos Adicionales

- **Overleaf Tutorials:** https://www.overleaf.com/learn
- **LaTeX WikiBook:** https://en.wikibooks.org/wiki/LaTeX
- **APA Style Guide:** https://apastyle.apa.org/
- **UNED Manual de PECs:** Manual_PECs_ESTUDIANTES-3.pdf

---

**¡Listo para compilar tu PEC C!**

Si tienes problemas técnicos con LaTeX, lo más fácil es usar Overleaf (en línea). Si tienes preguntas sobre el contenido, consulta la Guía_Completar_PEC_C.md.
