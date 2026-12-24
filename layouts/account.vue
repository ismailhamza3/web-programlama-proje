<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="flex-1">
      <div class="container-page grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <AccountSidebar class="min-w-0 self-start" />
        <div class="min-w-0"><slot /></div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
