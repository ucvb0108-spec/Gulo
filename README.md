# Gulo

Gulo is an Android voice-assistant app with English, Hindi, and Hinglish interface and speech-language options.

## Build the APK

Install JDK 17, Android SDK Platform 35, and Gradle 8.7, then run:

```sh
gradle --no-daemon assembleDebug
```

The installable debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

The APK packages the assistant UI locally in a WebView. Microphone access is requested only when voice input is used. Online AI requires an OpenAI-compatible chat-completions endpoint configured in Assistant settings. Offline free-form replies use the browser's on-device language model when supported; the built-in replies are used when it is unavailable.

Choose **English**, **हिन्दी**, or **Hinglish** from the language selector. Hindi and Hinglish also set the voice-recognition locale and ask connected/on-device AI to respond in that language.
