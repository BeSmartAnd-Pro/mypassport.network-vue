# mypassport dla Vue

## Instalacja

Wymaga Vue 3.5 lub nowszego w serii 3.x oraz Node.js 22.12 lub nowszego.

```sh
npm install @besmartandpro/mypassport.network-vue
```

## Przycisk logowania

Skopiuj `mypassport-mark.png` z paczki do katalogu publicznego aplikacji. Ustaw `href` na trasę backendu, która rozpoczyna logowanie.

```vue
<script setup lang="ts">
import { SignInButton } from '@besmartandpro/mypassport.network-vue';
import '@besmartandpro/mypassport.network-vue/sign-in.css';
</script>

<template>
  <SignInButton
    href="/auth/mypassport"
    logo-src="/mypassport-mark.png"
  />
</template>
```

W Nuxt arkusz CSS możesz dodać w polu `css` w `nuxt.config.ts`.

Przycisk domyślnie pokazuje logo i tekst. Ustaw `variant="icon"`, aby wyświetlić samo logo z etykietą dostępności. `dark` włącza ciemny wariant, a `full-width` rozciąga wariant z tekstem na szerokość kontenera.

## Język

Domyślny język to polski. Zmień go przez `locale`, np. `locale="en-US"`, albo ustaw własny tekst przez `label`. Dla nieobsługiwanego języka komponent używa angielskiego.
