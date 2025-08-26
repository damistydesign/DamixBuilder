# DamixBuilder - Generador Web con IA

Una aplicación en React que genera código HTML utilizando modelos de IA locales y en la nube.

## Características

- Generación de código HTML con IA
- Vista previa en tiempo real
- Historial de generaciones
- Personalización de colores
- Modo claro/oscuro
- Exportación de proyectos
- Soporte para múltiples proveedores de IA (LM Studio, OpenAI, Ollama, HuggingFace)

## Configuración

1. Clona el repositorio
2. Instala las dependencias: `npm install`
3. Copia el archivo `.env.example` a `.env`
4. Configura las variables de entorno en `.env` según tu proveedor de IA
5. Inicia la aplicación: `npm run dev`

## Uso con diferentes proveedores de IA

### LM Studio (por defecto)
```
VITE_APP_TITLE=DamixBuilder`
VITE_APP_DESCRIPTION=Generador de sitios web con IA local
VITE_API_BASE_URL=http://localhost:1234
VITE_API_KEY=lm-studio
VITE_PRIMARY_COLOR=#6e45e2
```

1. Descarga e instala [LM Studio](https://lmstudio.ai/)
2. Inicia LM Studio y busca un modelo compatible (Mistral, DeepSeek Coder, Phi-2, etc)
3. Haz clic en "Start Server" en la pestaña "Local Server"
4. Asegúrate de que la URL y API key en tu `.env` coincidan con la configuración de LM Studio

### OpenAI
```
VITE_APP_TITLE=DamixBuilder
VITE_APP_DESCRIPTION=Generador de sitios web con IA
VITE_API_BASE_URL=https://api.openai.com
VITE_API_KEY=tu-api-key-de-openai
VITE_PRIMARY_COLOR=#6e45e2
```

1. Obtén una API key de [OpenAI](https://platform.openai.com/)
2. Configura las variables de entorno como se muestra arriba
3. La aplicación detectará automáticamente que estás usando OpenAI

### Ollama
```
VITE_APP_TITLE=DamixBuilder
VITE_APP_DESCRIPTION=Generador de sitios web con IA local
VITE_API_BASE_URL=http://localhost:11434
VITE_API_KEY=ollama
VITE_PRIMARY_COLOR=#6e45e2
```

1. Instala [Ollama](https://ollama.ai/)
2. Descarga un modelo: `ollama pull llama2`
3. Inicia Ollama y asegúrate de que esté ejecutándose en el puerto 11434

### HuggingFace Inference API
```
VITE_APP_TITLE=DamixBuilder
VITE_APP_DESCRIPTION=Generador de sitios web con IA
VITE_API_BASE_URL=https://api-inference.huggingface.co
VITE_API_KEY=tu-api-key-de-huggingface
VITE_PRIMARY_COLOR=#6e45e2
```

1. Obtén una API key de [HuggingFace](https://huggingface.co/)
2. Configura las variables de entorno como se muestra arriba

## Personalización de modelos

Puedes personalizar los modelos disponibles modificando el archivo `src/utils/api.js`. 

En la constante `MODEL_MAP`, agrega o modifica los modelos según tu proveedor:

```javascript
export const MODEL_MAP = {
  [API_PROVIDERS.LM_STUDIO]: {
    'Mi Modelo Personalizado': 'nombre-del-modelo',
    // ... otros modelos
  },
  // ... otros proveedores
};
```

Personalización de la aplicación
Puedes personalizar la aplicación modificando las variables de entorno:

`VITE_APP_TITLE`: Título de la aplicación

`VITE_APP_DESCRIPTION`: Descripción que aparece bajo el título

`VITE_PRIMARY_COLOR`: Color principal de la interfaz (en formato hexadecimal)

Scripts Disponibles
`npm run dev`: Inicia el servidor de desarrollo

`npm run build`: Construye la aplicación para producción

`npm run preview`: Previsualiza la build de producción

Estructura del Proyecto
```
src/
├── components/     # Componentes de React
├── hooks/          # Hooks personalizados
├── utils/          # Utilidades y funciones helpers
└── App.jsx         # Componente principal
```

## Solución de problemas
### La API no se conecta
* Verifica que tu proveedor de IA esté ejecutándose

* Comprueba que la URL base y la API key sean correctas

* Asegúrate de que no haya problemas de CORS

### Los modelos no aparecen
* Revisa la consola del navegador para ver errores

* Verifica que tu proveedor de IA tenga los modelos disponibles

### Error al generar código
* Intenta con un prompt más específico

* Verifica que tu modelo soporte la generación de código HTML

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.