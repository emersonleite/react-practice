# Desenvolvimento local

## Iniciar o servidor

Execute no terminal, na pasta do projeto:

```sh
npm run dev
```

Abra [http://localhost:5173/](http://localhost:5173/) no navegador. O script `dev` usa
`vite --host 0.0.0.0` para permitir o acesso pelo encaminhamento de portas do VS Code ou de
outro ambiente remoto. Sem essa opção, o Vite pode escutar apenas no loopback do ambiente,
causando erro de conexão na porta.

## Hot reload

O hot reload é aplicado ao salvar os arquivos; normalmente não é necessário atualizar a
página manualmente. Em `vite.config.ts`, `server.watch.usePolling` está habilitado porque
alguns ambientes remotos ou contêineres não notificam o Vite sobre mudanças nos arquivos.
O polling pode aumentar o uso de CPU, mas garante que essas alterações sejam detectadas.

## Aviso de rede

`0.0.0.0` expõe o servidor de desenvolvimento nas interfaces de rede do ambiente. Use essa
configuração apenas em um ambiente de desenvolvimento confiável, não como servidor de produção.
