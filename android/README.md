# FinSim India Android app

This Android project uses the package ID `com.finsimindia.app` and loads the published FinSim India website:

`https://sudheepreddyvanteru-gif.github.io/FinSim-India/`

It is a lightweight WebView wrapper. It does not execute trades or add a broker connection. It needs an internet connection to load the website.

## Build an installable debug APK

The repository workflow **Build FinSim India Android APK** builds the debug APK whenever files in `android/` change on `main`, and can also be started manually from GitHub Actions.

After the workflow finishes successfully:

1. Open the repository on GitHub.
2. Open **Actions** and choose **Build FinSim India Android APK**.
3. Open the latest successful run.
4. In **Artifacts**, download `finsim-india-android-debug-apk`.
5. Extract the ZIP and install `app-debug.apk` on an Android device.

This is a debug-signed APK for testing and direct installation. A Play Store release needs a separately managed release-signing key. Never commit a keystore or signing password to this repository.

## Sign-in note

The website currently offers Google and GitHub sign-in. Some identity providers block sign-in from embedded WebViews. The PWA installed through Chrome is the recommended way to use the complete website sign-in experience. This APK build does not replace or modify the website's authentication system.

## Install the PWA

On an Android device, open the FinSim India website in Chrome, open the three-dot menu, and choose **Install app** (or **Add to Home screen**, depending on Chrome's prompt). The existing web manifest, icons, and service worker are already in the website repository.

The PWA and APK both load the same published website. Website updates therefore appear in both without rebuilding the Android wrapper.
