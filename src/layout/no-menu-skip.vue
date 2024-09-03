<template>
    <app-main class="appMain" />
</template>

<script>
import { appMain } from './components'
export default{
    name: 'LayoutSkip',
    components: { appMain },
}
</script>

<style lang="scss" scoped>
.appMain {
    height: 100%;
    padding: 0;
}
</style>
