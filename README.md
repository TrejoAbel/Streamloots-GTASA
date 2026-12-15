# Streamloots & GTA SA Bridge

Este proyecto es un puente entre las cartas de Streamloots y GTA SA, el objetivo es claro, hacer retos con GTA SA añadiendo interactividad en Streaming, para ello se usarán cartas de streamloots con nombres específicos, cada carta canjeada creará una cola de comandos que el juego ejecutará uno seguido del otro, con excepciones en comandos como "low_gravity", "freeze", "slow", "fast" y "drunk" donde tienes que esperar a que termine para ejecutar otro comando, esto debido a que el manejo del tiempo dentro del juego es muy delicado. Los comandos no se ejecutan a no ser que el usuario esté en partida, si el juego no se ejecuta o está en el menú o cualquier otro lado, los comandos se apilarán en la cola hasta entrar al juego.

#### Requisitos:
- GTA SA 1.0
- [CLEO 4.4.4](https://github.com/cleolibrary/CLEO4/releases/tag/v4.4.4)
- [ASILOADER](https://github.com/ThirteenAG/Ultimate-ASI-Loader/releases)
- [Bun](https://bun.sh)
- [SannyBuilder](https://sannybuilder.com/#download)

#### Documentación:
- [SannyBuilder](https://library.sannybuilder.com/#/sa/script)

#### Instrucciones:
"index.ts" es el archivo encargado de escuchar los cambios en tu URL única de streamloots para escuchar las alertas de Streamloots, tienes cambiar el valor de "STREAMLOOTS_TOKEN", por el de tu token, el cuál tiene una estructura similar a:
XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX

Una vez cambiado, ejecutar el comando:
``` 
bun build --compile index.ts --outfile streamloots.exe
```

Copiar el ejecutable "streamloots.exe" y el archivo "config.json" a la ruta base de tu carpeta de instalación de GTA SA. Después, copiar el archivo streamloots.cs a la carpeta cleo dentro de GTA SA.

Opcionalmente puedes cambiar el ícono del ejecutable con el programa Resource Hacker por el ya incluído o uno propio, así mismo, puedes editar el archivo streamloots.txt en el IDE SannyBuilder para modificar a gusto cada comando, para añadir nuevos comandos simplemente añade un nuevo campo al config.json y añade una condición if al bucle.

Previamente se tienen que crear cartas de streamloots con el nombre indicado en "allCommands.txt".

Una vez esté todo hecho, ejecutar el programa streamloots.exe y el GTA SA, si todo sale bien, cada carta con el nombre indicado ejecutará una acción dentro del juego.

De momento no puedo facilitar una build completa, tendrás que recopilar por tu cuenta el juego y demás requisitos, tampoco garantizo que combinar diferentes versiones de cleo o asiloader haga que el funcionamiento sea estable.

#### Pruebas locales
Para realizar pruebas locales rápidas si aún no tienes tu colección de cartas de Streamloots, o te encuentras desarrollando tus propios comandos, puedes ejecutar:
```
bun run idx.ts
```

El cuál envés de escuchar eventos desde streamloots los hace localmente en el puerto [6767](127.0.0.1:6767), también ejecuta:
```
bun run fetch.ts
```

Que es una UI sencilla que se ejecuta en el puerto [6769](127.0.0.1:6767) donde puedes presionar botones asimilando el funcionamiento de las cajas, para añadir nuevos comandos debes de modificar config.json y streamloots.txt.