<template>
    <div style="border: solid 1px gray; margin: 5px; padding: 5px">
        <h2>Sender</h2>
        <button @click="sendMessage">event emitt~</button>
    </div>
</template>

<script>
export default {
    name: 'Sender',
    methods: {
        sendMessage() {
            this.emitter.emit('message', new Date().toLocaleString() + '에 발신된 메시지');
        },
    },
};
</script>