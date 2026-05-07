// ecosystem.config.cjs
module.exports = {
  apps: [{
    name: 'accrareset',
    script: './.output/server/index.mjs',
    env: {
      NODE_ENV: 'production',
      PORT: 3003,  // Production port
      HOST: '0.0.0.0',
      NITRO_PORT: 3003,
      NITRO_HOST: '0.0.0.0'
    },
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    watch: false,
    max_memory_restart: '1G'
  }]
}