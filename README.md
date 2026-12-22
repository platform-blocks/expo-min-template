<p ta="center">
  <a href="https://plocks.dev/" rel="noopener" target="_blank"><img width="75" height="75" src="https://raw.githubusercontent.com/platform-blocks/plocks/HEAD/apps/docs/assets/favicon.png" alt="plocks logo"/></a>
</p>

<h1 ta="center">plocks Minimal Expo Template</h1>

<p ta="center">
  The smallest <a href="https://expo.dev">Expo</a> starter for <a href="https://plocks.dev">plocks</a>: one screen with the provider set up and nothing to delete. Runs on iOS, Android, and web.
</p>

## Get started

```bash
npx create-expo-app@latest my-app --template https://github.com/platform-blocks/expo-min-template
cd my-app
npx expo start
```

Press `i` for iOS, `a` for Android, or `w` for web, then start editing [`App.tsx`](./App.tsx).

Prefer GitHub? Click **Use this template**, clone your new repository, and run `npm install` before `npx expo start`.

## What is plocks?

[plocks](https://plocks.dev) is an open-source UI component library for [React Native](https://reactnative.dev). You write your screens once and they run on iOS, Android, and the web, with light and dark themes and accessibility built in.

- [Browse 100+ UI components](https://plocks.dev/components) with live demos, from buttons and forms to navigation and overlays
- [Explore the chart catalog](https://plocks.dev/charts) you can add with `@plocks/charts`
- [See example screens](https://plocks.dev/examples) such as a dashboard, a login form, and a settings page
- [Read the getting started guide](https://plocks.dev/getting-started) for installation steps and the other starter templates

Have a question or an idea? Come say hi on [Discord](https://discord.gg/kbHjwzgXbc), or star the project on [GitHub](https://github.com/platform-blocks/plocks).

## Optional features

This starter installs only the core UI peers and Expo's web runtime. Built-in icons ship with `@plocks/ui`. Add integrations when you need them, for example `npx expo install expo-haptics` for haptic feedback, or `npm install @plocks/charts` for charts. `PlocksProvider` already supplies safe-area handling.
