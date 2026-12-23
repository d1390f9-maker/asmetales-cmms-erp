#!/usr/bin/env python3 -I
"""
Phase 6 Migration Generator — Registro de horas + Configuraciones + Recargos + Compensatorios
Reads source data and generates phase6-horas-configuraciones.sql
"""

import json
import uuid
import re
import sys
from datetime import datetime

EMPRESA_ID = "11111111-1111-1111-1111-111111111111"

# Client UUID mapping from AppSheet → known client names
CLIENT_UUID_MAP = {
    "OsepzWU67L4HidgCA48va8": "ENTREPALMAS",
    "9XBrNjfERj4yah46TW4Dba": "INGENIO RISARALDA",
    "g9QQb4vFu19OZQNmmFjtPG": "CONSORCIO LAGUNA RIO FRIO",
    "M9MqbCYmiLrOS7OatyCwb2": "AGRICOLA DEL ALTO",
    "gz72MIJk0C0HFYk3JYLbgZ": "COFERTIL",
    "1SBXH3gbC35bYCITCbsU7X": "EGGERSMANN GMBH",
    "xFUhwtvfJ4hs9OhDc4agic": "TERRASABIA",
    "0vg2Cp0ytn4cI1JBH-C8y6": "INTEGRATIVA AGROPECUARIA",
    "kBM7p8npBCFY5K5o4Qcefv": "BIO-ABONOS GAIA",
    "6aziMWDPmThzTQcMIJvpXh": "BIOSOIL",
    "iqi8Q136ahf2lsVy6e5Jvo": "EMPRESA DE ASEO DE BUCARAMANGA",
    "K4eP7yOWs4JVKfdOEGDOAg": "DELIFLOR AMERICAS",
    "ydVHbv1stHV1jbwpLIZ7eq": "I+D CONSULTING",
    "Dxju3rA5B6sfug31pimZQh": "GENVAL SAS",
    "D1fvh8BEVyBq3dNqtxn0tG": "Julian David Muñoz Suarez",
    "eGVRoTExB50ajKBjnlsrwO": "EMPRESA PUBLICA DE ALCANTARILLADO DE SANTANDER",
    "M3kZiKwA7c4NLAbmCvsUmr": "Oscar Andrés Díaz León",
    "Memt9bMz074imFJfOf87d7": "BIOAGRICOLA DEL LLANO",
    "ryJoIT7vHmhqkDNByZCuiy": "TECNOLACGROUP",
    "aK7aYDLc6v8mlFeJ1A6XJh": "AVICOLA NACIONAL",
    "Z4R6kB1l4p4oIN4GU-EYud": "INCUBADORA SANTANDER",
}

# ===================== EMBEDDED DATA =====================

RECARGOS_DATA = [
    ["4fd83f89", "Recargo nocturno", "35%", "1/7/2025 0:00:00"],
    ["03b53287", "Hora extra diurna", "25%", "1/7/2025 0:00:00"],
    ["12db5763", "Hora extra nocturna", "75%", "1/7/2025 0:00:00"],
    ["c1aadcc8", "Recargo dominical o festivo", "80%", "1/7/2025 0:00:00"],
    ["483b3205", "Recargo nocturno dominical o festivo", "115%", "1/7/2025 0:00:00"],
    ["18982002", "Hora extra diurna dominical o festiva", "105%", "1/7/2025 0:00:00"],
    ["085d2862", "Hora extra nocturna dominical o festiva", "155%", "1/7/2025 0:00:00"],
    ["16ab9978", "Recargo dominical o festivo", "90%", "1/7/2026 0:00:00"],
    ["61340186", "Hora extra diurna dominical o festiva", "115%", "1/7/2026 0:00:00"],
    ["bc6a2cd7", "Hora extra nocturna dominical o festiva", "165%", "1/7/2026 0:00:00"],
    ["78554967", "Recargo dominical o festivo", "100%", "1/7/2027 0:00:00"],
    ["cf9f8c4e", "Hora extra diurna dominical o festiva", "125%", "1/7/2027 0:00:00"],
    ["3083ab2e", "Hora extra nocturna dominical o festiva", "175%", "1/7/2027 0:00:00"],
]

COMPENSATORIOS_DATA = [
    ["3f0799ce","b4ze-6FiWM4LYjSVBmO3J9","Descanso","07/02/2025 7:00:00","1.5","07/02/2025 8:30:00","TRUE"],
    ["bb8160a5","GR9iL3sZBr4JEVrOCzCec7","Descanso","07/02/2025 7:00:00","9","10/02/2025 7:00:00","TRUE"],
    ["b55425ae","b4ze-6FiWM4LYjSVBmO3J9","Descanso","12/02/2025 7:00:00","1","12/02/2025 8:00:00","TRUE"],
    ["383c07a7","b4ze-6FiWM4LYjSVBmO3J9","Descanso","13/02/2025 7:00:00","1","13/02/2025 8:00:00","TRUE"],
    ["fb096b1d","b4ze-6FiWM4LYjSVBmO3J9","Descanso","14/02/2025 7:00:00","1","14/02/2025 20:00:00","TRUE"],
    ["f562d6a6","GR9iL3sZBr4JEVrOCzCec7","Descanso","14/02/2025 7:00:00","4","14/02/2025 11:00:00","TRUE"],
    ["e47b05fc","GR9iL3sZBr4JEVrOCzCec7","Descanso","17/02/2025 7:00:00","4","17/02/2025 11:00:00","TRUE"],
    ["90f8610f","b4ze-6FiWM4LYjSVBmO3J9","Descanso","26/02/2025 7:00:00","3.5","26/02/2025 10:30:00","TRUE"],
    ["a45576e2","GR9iL3sZBr4JEVrOCzCec7","Descanso","27/02/2025 7:00:00","9","27/02/2025 17:00:00","TRUE"],
    ["584e1a76","b4ze-6FiWM4LYjSVBmO3J9","Descanso","07/03/2025 7:00:00","3","07/03/2025 10:00:00","TRUE"],
    ["b6e9cdd2","oioXo65T5P4E6m1S77YGR8","Descanso","07/03/2025 7:00:00","2","07/03/2025 9:00:00","TRUE"],
    ["fc00eeb1","b4ze-6FiWM4LYjSVBmO3J9","Descanso","21/03/2025 13:00:00","4","25/03/2025 7:00:00","TRUE"],
    ["aab5881f","t0XDTR74Yz4RuZlWIuc0_3","Descanso","20/03/2025 7:00:00","9","21/03/2025 7:00:00","TRUE"],
    ["2c7b0e80","GR9iL3sZBr4JEVrOCzCec7","Descanso","20/03/2025 7:00:00","9","21/03/2025 7:00:00","TRUE"],
    ["085c82fc","oioXo65T5P4E6m1S77YGR8","Descanso","14/03/2025 7:00:00","2","14/03/2025 9:00:00","TRUE"],
    ["a25c963c","oioXo65T5P4E6m1S77YGR8","Descanso","18/03/2025 7:00:00","1","18/03/2025 8:00:00","TRUE"],
    ["3c9bb475","oioXo65T5P4E6m1S77YGR8","Descanso","31/03/2025 13:00:00","4","31/03/2025 17:00:00","TRUE"],
    ["ad183d30","t0XDTR74Yz4RuZlWIuc0_3","Descanso","31/03/2025 15:00:00","2","01/04/2025 7:00:00","TRUE"],
    ["76b9ae11","b4ze-6FiWM4LYjSVBmO3J9","Descanso","01/04/2025 7:00:00","1","01/04/2025 8:00:00","TRUE"],
    ["5704eef5","oioXo65T5P4E6m1S77YGR8","Descanso","03/04/2025 7:00:00","1","03/04/2025 8:00:00","TRUE"],
    ["57bd6aa6","0j5YXJv2iK4dUsffrYmvla","Descanso","09/04/2025 7:00:00","2.5","09/04/2025 9:30:00","TRUE"],
    ["3fd229fd","GR9iL3sZBr4JEVrOCzCec7","Descanso","09/04/2025 7:00:00","4","09/04/2025 11:00:00","TRUE"],
    ["fb4f9da9","b4ze-6FiWM4LYjSVBmO3J9","Descanso","16/04/2025 7:00:00","9","17/04/2025 17:00:00","TRUE"],
    ["17127a75","t0XDTR74Yz4RuZlWIuc0_3","Descanso","14/04/2025 15:00:00","2","15/04/2025 7:00:00","TRUE"],
    ["d6a58c9c","t0XDTR74Yz4RuZlWIuc0_3","Descanso","16/04/2025 15:30:00","1.5","21/04/2025 7:00:00","TRUE"],
    ["1b330902","t0XDTR74Yz4RuZlWIuc0_3","Descanso","21/04/2025 13:00:00","4","22/04/2025 7:00:00","TRUE"],
    ["3e7ac7c6","oioXo65T5P4E6m1S77YGR8","Descanso","22/04/2025 7:00:00","9","23/04/2025 7:00:00","TRUE"],
    ["dc6b58de","oioXo65T5P4E6m1S77YGR8","Descanso","23/04/2025 7:00:00","9","24/04/2025 7:00:00","TRUE"],
    ["10617b27","t0XDTR74Yz4RuZlWIuc0_3","Descanso","30/04/2025 7:00:00","1","30/04/2025 8:00:00","TRUE"],
    ["ea471a30","GR9iL3sZBr4JEVrOCzCec7","Descanso","30/04/2025 7:00:00","18","05/05/2025 7:00:00","TRUE"],
    ["403fe418","b4ze-6FiWM4LYjSVBmO3J9","Descanso","30/04/2025 7:00:00","18","05/05/2025 7:00:00","TRUE"],
    ["3ef8d965","t0XDTR74Yz4RuZlWIuc0_3","Descanso","30/04/2025 13:00:00","0.5","30/04/2025 13:30:00","TRUE"],
    ["4d2f0a87","oioXo65T5P4E6m1S77YGR8","Descanso","02/05/2025 7:00:00","1","02/05/2025 8:00:00","TRUE"],
    ["62eddf91","t0XDTR74Yz4RuZlWIuc0_3","Descanso","12/05/2025 7:00:00","2","12/05/2025 9:00:00","TRUE"],
    ["c6fe8600","t0XDTR74Yz4RuZlWIuc0_3","Descanso","13/05/2025 7:00:00","2","13/05/2025 9:00:00","TRUE"],
    ["b7539de5","t0XDTR74Yz4RuZlWIuc0_3","Descanso","20/05/2025 7:00:00","1.5","20/05/2025 8:30:00","TRUE"],
    ["6c0d599b","t0XDTR74Yz4RuZlWIuc0_3","Descanso","21/05/2025 7:00:00","9","21/05/2025 17:00:00","TRUE"],
    ["25a59b5b","t0XDTR74Yz4RuZlWIuc0_3","Descanso","28/05/2025 7:00:00","2","28/05/2025 9:00:00","TRUE"],
    ["a4795757","oioXo65T5P4E6m1S77YGR8","Descanso","03/06/2025 7:00:00","9","04/06/2025 7:00:00","TRUE"],
    ["115a162f","oioXo65T5P4E6m1S77YGR8","Descanso","06/06/2025 7:00:00","1.5","06/06/2025 8:30:00","TRUE"],
    ["704fc874","b4ze-6FiWM4LYjSVBmO3J9","Descanso","17/06/2025 7:00:00","9","18/06/2025 7:00:00","TRUE"],
    ["c78c5683","t0XDTR74Yz4RuZlWIuc0_3","Descanso","10/07/2025 7:00:00","9","11/07/2025 7:00:00","TRUE"],
    ["1d8802df","GR9iL3sZBr4JEVrOCzCec7","Descanso","28/07/2025 7:00:00","9","28/07/2025 17:00:00","TRUE"],
    ["06bc1393","t0XDTR74Yz4RuZlWIuc0_3","Descanso","01/09/2025 7:00:00","3","01/09/2025 10:00:00","TRUE"],
    ["d4d8e857","oioXo65T5P4E6m1S77YGR8","Descanso","30/09/2025 7:00:00","9","30/09/2025 17:00:00","TRUE"],
    ["ba4c4a53","oioXo65T5P4E6m1S77YGR8","Descanso","25/09/2025 7:00:00","18","29/09/2025 7:00:00","TRUE"],
    ["7219301a","GR9iL3sZBr4JEVrOCzCec7","Descanso","25/09/2025 7:00:00","18","29/09/2025 7:00:00","TRUE"],
    ["33eda03f","GR9iL3sZBr4JEVrOCzCec7","Descanso","01/10/2025 7:00:00","4","01/10/2025 11:00:00","TRUE"],
    ["15b80467","t0XDTR74Yz4RuZlWIuc0_3","Descanso","15/10/2025 7:00:00","2","15/10/2025 9:00:00","TRUE"],
    ["5741dbf9","t0XDTR74Yz4RuZlWIuc0_3","Descanso","16/10/2025 7:00:00","3","16/10/2025 10:00:00","TRUE"],
    ["3fd29af4","t0XDTR74Yz4RuZlWIuc0_3","Descanso","17/10/2025 7:00:00","3","17/10/2025 10:00:00","TRUE"],
    ["e11f3f0f","t0XDTR74Yz4RuZlWIuc0_3","Descanso","20/10/2025 15:30:00","1.5","20/10/2025 17:00:00","TRUE"],
    ["cfd4817f","t0XDTR74Yz4RuZlWIuc0_3","Descanso","21/10/2025 15:00:00","2","22/10/2025 17:00:00","TRUE"],
    ["686a78e9","t0XDTR74Yz4RuZlWIuc0_3","Descanso","28/10/2025 13:00:00","1.75","28/10/2025 14:45:00","TRUE"],
    ["3728155c","t0XDTR74Yz4RuZlWIuc0_3","Descanso","30/10/2025 11:00:00","2.75","30/10/2025 14:45:00","TRUE"],
    ["5d8e6678","BYza1Wo8mmU3vu9dqy0JI7","Descanso","07/11/2025 7:00:00","9","08/11/2025 7:00:00","TRUE"],
    ["67a09a6f","GR9iL3sZBr4JEVrOCzCec7","Descanso","07/11/2025 9:00:00","2.5","07/11/2025 11:30:00","TRUE"],
    ["da69dd2f","BYza1Wo8mmU3vu9dqy0JI7","Descanso","14/11/2025 7:00:00","1.5","14/11/2025 8:30:00","TRUE"],
    ["86724b9b","GR9iL3sZBr4JEVrOCzCec7","Descanso","24/11/2025 7:00:00","9","24/11/2025 17:00:00","TRUE"],
    ["6dafbb57","GR9iL3sZBr4JEVrOCzCec7","Descanso","18/12/2025 7:00:00","9","18/12/2025 17:00:00","TRUE"],
    ["2d8ba731","BYza1Wo8mmU3vu9dqy0JI7","Descanso","23/12/2025 10:30:00","7.5","23/12/2025 17:00:00","TRUE"],
    ["c3ceeceb","GR9iL3sZBr4JEVrOCzCec7","Descanso","23/12/2025 10:30:00","7.5","23/12/2025 17:00:00","TRUE"],
    ["e0c08b2d","GR9iL3sZBr4JEVrOCzCec7","Descanso","18/02/2026 7:00:00","9","19/02/2026 7:00:00","TRUE"],
    ["4aa31251","GR9iL3sZBr4JEVrOCzCec7","Descanso","13/03/2026 7:00:00","8.8","16/03/2026 7:00:00","TRUE"],
    ["33bc73b2","t0XDTR74Yz4RuZlWIuc0_3","Descanso","30/04/2026 7:00:00","2","30/04/2026 9:00:00","TRUE"],
    ["6cc072de","BYza1Wo8mmU3vu9dqy0JI7","Descanso","30/04/2026 7:00:00","8.8","30/04/2026 5:00:00","TRUE"],
    ["22f4760e","GR9iL3sZBr4JEVrOCzCec7","Descanso","11/05/2026 7:00:00","8.8","12/05/2026 7:00:00","TRUE"],
]

CONFIGURACIONES_DATA = [
    ["4kFkyeg3k5cSARce78DTPc","Volteadora de compostaje","h65a9BzkiK4RuKv0-8a4p3","OsepzWU67L4HidgCA48va8","Images/h65a9BzkiK4RuKv0-8a4p3.Imagen.194143.jpg","- Pintura: RAL 5010 azul\n- Ancho de la pila 5,5 m\n- Movimiento de la pila durante el volteo 2,5 m\n- Tren de rodaje compacto\n- Zapatas de traslación metálicas reforzadas con placas de caucho","5/15/2024 1:30:00 PM","xolzICaRrSvRtWu8tIrcd3","OiXvzVvzEY2RmVYvfWAjJS , b8UN1FiNUzfgefStGazhUQ",""],
    ["81k3BjAFmFHsfeHid7fhnn","Volteadora de compostaje","Zwbb-qb3By4gyUwNZCAq49","9XBrNjfERj4yah46TW4Dba","Images/Zwbb-qb3By4gyUwNZCAq49.Imagen.155250.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5,5 m","1/18/2024 1:30:00 PM","HsbsJQho00iqtNQgw6D5po","ODIVHqhp7XVbpINFSviwaX , g6PBYMhujny19YUkAlsNjD , kRABIFetZXKhbCvXS1Xb4K",""],
    ["JiIxkLk0Xja3ht8isA2x9p","Volteadora de compostaje","wIRT3JOYU5412c9eYJ6zE1","OsepzWU67L4HidgCA48va8","Images/wIRT3JOYU5412c9eYJ6zE1.Imagen.155244.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5 m","5/15/2024 1:30:00 PM","2tJGB_G9EI4GylQjueqKy9","n8noO31SR6Se7qNC3STp5G , UXRNcrXNprSPRix7UGqzrD , CqTOrewcRHl9gZJfKvbLcY",""],
    ["TDc4YbR0vyDZ5cLB9Nq7Bz","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","g9QQb4vFu19OZQNmmFjtPG","Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","6/13/2024 1:30:00 PM","RrxFlKB3wGSfxW8Ordgpxi","ZG7yumgW5jiVpumFqvQUsZ",""],
    ["oRvmXLM7hx4ovQ7ZcMTLpu","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","M9MqbCYmiLrOS7OatyCwb2","Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","6/17/2024 1:30:00 PM","cc0hsnAOWZqlPwD0B2nf0b","KgZXYhV4fBiINIPugvWK2R",""],
    ["onr7xiSktbOXJT5eScmrj5","Volteadora de compostaje","EHaFlhKEHh4kYP3e7j1eo2","gz72MIJk0C0HFYk3JYLbgZ","Equipo::Images/EHaFlhKEHh4kYP3e7j1eo2.Imagen.153058.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3,8 m","8/5/2024 8:37:30 AM","llZOnZRcdfBkPIC2OidBr3","vSz5yBZmbGP65iv7f8TFTw , P8oLUeemNzdLI0GwGilbcp",""],
    ["CJaKLGq1ivMtO4zpxirCEU","Volteadora de compostaje","Zwbb-qb3By4gyUwNZCAq49","1SBXH3gbC35bYCITCbsU7X","Images/Zwbb-qb3By4gyUwNZCAq49.Imagen.155250.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5,5 m","8/21/2024 9:30:43 AM","","",""],
    ["2M4bdX1KRJs7V83sPCzOic","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","xFUhwtvfJ4hs9OhDc4agic","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","8/29/2024 11:42:35 AM","4Tloua8lyw1Sfg6RfXUCzw","9049nNyPScz25tAYPxzFgn , PgfPXBwGinMRbsH6CEaD6l , F60BpxSzlY6LkHeqmswQPl",""],
    ["6sG4qrg9d2CUeAK3npiown","Volteadora de compostaje","EHaFlhKEHh4kYP3e7j1eo2","0vg2Cp0ytn4cI1JBH-C8y6","Equipo::Images/EHaFlhKEHh4kYP3e7j1eo2.Imagen.153058.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3,8 m","9/26/2024 11:49:39 AM","QaJsGceG4P91VIdTYI1xPN","mjKSGHpH18TMduRdjvSFeU",""],
    ["amG5SsFlj4mwCixZhF6o2N","Volteadora de compostaje","wIRT3JOYU5412c9eYJ6zE1","0vg2Cp0ytn4cI1JBH-C8y6","Equipo::Images/wIRT3JOYU5412c9eYJ6zE1.Imagen.155244.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5 m","9/26/2024 12:00:06 PM","9EcuyuNLjovT0vgn1XuUBe","9fdpPpcDKXDbREL6KLW4qG",""],
    ["N1FwDVqNyZsqYlTSzGWoAW","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","kBM7p8npBCFY5K5o4Qcefv","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","11/13/2024 8:49:06 AM","gmGauWfeHT6Q7rWOES2lGy","y0yVqTkZFvvc8C6YKZzx9U",""],
    ["2xPUSpTKXhKkGNmDqrQSc7","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","6aziMWDPmThzTQcMIJvpXh","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","11/18/2024 3:26:22 PM","6GIboV9ylt1EKzSLzN24a3","z9z2LmuK7xv9dhoNQEYcRP , 2DweCQdafoArGYw7qCdmED , 7O1Bn3T7pPDOKoHZrDYtSS",""],
    ["ZgPxhr6AO2Sw2GLG3Run2n","Tamizadora de tambor","tJ9jrO-Oln4sInZHDd7nc0","iqi8Q136ahf2lsVy6e5Jvo","Equipo::Images/tJ9jrO-Oln4sInZHDd7nc0.Imagen.195443.png","Tamizadora specs","12/4/2024 7:28:50 AM","oDxwydEHxjqoVKUMbaHNxE","4rd2x93mqy5vfJ6s1bwhGJ",""],
    ["8nWpzcSvN7C5tjVpiCv9gr","Volteadora de compostaje","EHaFlhKEHh4kYP3e7j1eo2","iqi8Q136ahf2lsVy6e5Jvo","Equipo::Images/EHaFlhKEHh4kYP3e7j1eo2.Imagen.153058.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3,8 m","12/4/2024 7:29:53 AM","4n4wxQk3hlas9XrpsQek9J","JuMFW45EE4W4PgM9bwuG0X",""],
    ["xFOd8E9cLZ69PFCcrVQVMQ","Volteadora de compostaje","AJiR_1vlEG4TMFQux-Qa6c","iqi8Q136ahf2lsVy6e5Jvo","Equipo::Images/AJiR_1vlEG4TMFQux-Qa6c.Imagen.154401.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 4,5 m","12/4/2024 7:30:20 AM","KRNMFLnxkm0rBKWxJxYkUX","CtDSQm2JdnvbinVTVZwwYV",""],
    ["I1bq0Gb0TPnuHMezgCQnx8","Trituradora de un eje","f6GFxPqdCS4zIipHWabTxe","iqi8Q136ahf2lsVy6e5Jvo","Equipo::Images/f6GFxPqdCS4zIipHWabTxe.Imagen.182355.png","Trituradora specs","12/4/2024 8:14:14 AM","Tz06xHuF4588x5gxbAXXtj","loskus3SDxse1CTRPGa3JG",""],
    ["Fhmue4OXX2m2XpVUIOW2Fl","Trituradora de doble eje","homcMtfO5C4ZyALquDNVy3","iqi8Q136ahf2lsVy6e5Jvo","Equipo::Images/homcMtfO5C4ZyALquDNVy3.Imagen.185530.png","Trituradora doble eje specs","12/4/2024 8:14:45 AM","gohphrcfC8UTP2ZsHDFPos","ZL53EAo8TDPLL3P3wBeSVE",""],
    ["SmHI5pqQowAQ02KrqYtCVH","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","K4eP7yOWs4JVKfdOEGDOAg","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","1/13/2025 2:47:53 PM","ZQS7usucy8w7x3CRepZYKQ","ux5qU5Jfnbwt49CO6o2yCF",""],
    ["9Pk2J1ivgdaMgdUTHyR7gk","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","ydVHbv1stHV1jbwpLIZ7eq","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","2/3/2025 9:29:16 AM","OzeTbfdXVpTA22SQmkKx1S","IZ0THfOI6rECzHSqi9t5ww",""],
    ["IQ88DN5ifBaTqrOUNTGLO4","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","Dxju3rA5B6sfug31pimZQh","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","2/26/2025 1:35:55 PM","1f4rZSblM4DZUZKuliFXtC","buyBr2ATvXYdKZKLB95r9Z",""],
    ["BtWn3KhW6aeHpOgTJQvPA6","Volteadora de compostaje","h65a9BzkiK4RuKv0-8a4p3","D1fvh8BEVyBq3dNqtxn0tG","Equipo::Images/h65a9BzkiK4RuKv0-8a4p3.Imagen.194143.jpg","- Pintura: RAL 5010 azul\n- Ancho de la pila 5,5 m","3/11/2025 3:29:04 PM","gw03ohwMREQACzY2RnEaki","U7ah2Ri2UoMkY1BImb0EXb",""],
    ["q2SSOA1ZT83tgXDxWxDOhd","Volteadora de compostaje","Zwbb-qb3By4gyUwNZCAq49","D1fvh8BEVyBq3dNqtxn0tG","Equipo::Images/Zwbb-qb3By4gyUwNZCAq49.Imagen.155250.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5,5 m","3/11/2025 3:49:13 PM","XKLtPrEpMudAXNQHWQCyQS","EXw3QGwD9IuF0VtbxlNxRe , MVEBLc62wf9IsRobMvpCoX",""],
    ["l9rxC0J7RJpKuZf0iy782O","Volteadora de compostaje","Zwbb-qb3By4gyUwNZCAq49","eGVRoTExB50ajKBjnlsrwO","Equipo::Images/Zwbb-qb3By4gyUwNZCAq49.Imagen.155250.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5,5 m","4/4/2025 9:43:16 AM","dMd7xTowKkLtvD5CPMdUyC","T23bUw4RwTqCqfcTFGQGOF , 3AvNM2a65WuiNhKSytZYRQ , rMNIqt6CDbkED7dv1sNM8L",""],
    ["T6blYuwTLTqa5KhCSzvwsK","Tamizadora de tambor","tJ9jrO-Oln4sInZHDd7nc0","eGVRoTExB50ajKBjnlsrwO","Equipo::Images/tJ9jrO-Oln4sInZHDd7nc0.Imagen.195443.png","Tamizadora specs","4/7/2025 1:30:37 PM","BI8sMQ3g5Jc6jfTsDFPIRf","w8okM6HxkG3EhVawdw2pBc , roo8LqLVfW4b9S1ZKHiRkM",""],
    ["wiSYxy6W99XezLE0mStgr6","Trituradora de doble eje","homcMtfO5C4ZyALquDNVy3","eGVRoTExB50ajKBjnlsrwO","Equipo::Images/homcMtfO5C4ZyALquDNVy3.Imagen.185530.png","Trituradora doble eje specs","4/7/2025 2:01:12 PM","sbfmMkpl9WBs66ZK3rCwWg","XIQHM9qvvINTXIB9YwExjd",""],
    ["JXJ5EbjyQDTnG9iJGKfBL3","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","M3kZiKwA7c4NLAbmCvsUmr","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","4/23/2025 13:37:52","d42376da","Grb5hEe6fsaQ9VBKEMkYwh",""],
    ["PyIZ386kgMsQaX3t62tWnF","Volteadora de compostaje","EHaFlhKEHh4kYP3e7j1eo2","M3kZiKwA7c4NLAbmCvsUmr","Equipo::Images/EHaFlhKEHh4kYP3e7j1eo2.Imagen.153058.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3,8 m","4/23/2025 15:20:10","036a7d59","PB53VjEWGHhZFtkGq391jp",""],
    ["SY4FveFJQVVOi70e2EwHvR","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","Memt9bMz074imFJfOf87d7","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","6/25/2025 7:25:25","16553fe7","q79tysMJVgocSxz90wRKAT",""],
    ["6EX6itVVBTMTAyKxTLs1st","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","ryJoIT7vHmhqkDNByZCuiy","Equipo::Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","9/26/2025 7:45:02","83b2fdf8","oIbHN0oH0UQy490fNabNdv",""],
    ["pYnsbs87t7MGOg7PkuaIXq","Volteadora de compostaje","EHaFlhKEHh4kYP3e7j1eo2","aK7aYDLc6v8mlFeJ1A6XJh","Equipo::Images/EHaFlhKEHh4kYP3e7j1eo2.Imagen.153058.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3,8 m","10/28/2025 9:08:07","a8b52b2b","LacPzNKol6rY8dOTaVQHOX",""],
    ["3FB32595DseGIly5AEW8Mc","Volteadora de compostaje","wIRT3JOYU5412c9eYJ6zE1","OsepzWU67L4HidgCA48va8","Equipo::Images/wIRT3JOYU5412c9eYJ6zE1.Imagen.155244.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 5 m","2/9/2026 16:18:42","8d97587c","EyEsat1Foutu6QG3Rlw6ZW , l1e7ML5ZIBm30p8uEQCsO5 , 0FpfEHFj7LXW4qo68stnwh",""],
    ["mAN3IelZoVYqxpGawAUIK1","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","Z4R6kB1l4p4oIN4GU-EYud","Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","3/19/2026 10:55:27","","",""],
    ["p9KBpTbS5fUbgOpbjk3ea2","Volteadora de compostaje","LbN2ipAc8x41A0PZeJvvWd","6aziMWDPmThzTQcMIJvpXh","Images/LbN2ipAc8x41A0PZeJvvWd.Imagen.152552.png","- Pintura: RAL 5010 azul\n- Ancho de la pila 3 m","4/6/2026 14:31:36","","",""],
]


def esc(val):
    if val is None:
        return "NULL"
    s = str(val).replace("'", "''")
    return f"'{s}'"


def parse_datetime_flexible(s):
    if not s or s.strip() == "":
        return None
    s = s.strip()
    formats = [
        "%m/%d/%Y %H:%M:%S",
        "%d/%m/%Y %H:%M:%S",
        "%m/%d/%Y %I:%M:%S %p",
        "%Y-%m-%dT%H:%M:%S",
        "%m/%d/%Y",
        "%d/%m/%Y",
    ]
    for fmt in formats:
        try:
            dt = datetime.strptime(s, fmt)
            return dt.strftime("%Y-%m-%d %H:%M:%S")
        except ValueError:
            continue
    # Try without time
    for fmt in ["%m/%d/%Y", "%d/%m/%Y"]:
        try:
            dt = datetime.strptime(s.split(" ")[0], fmt)
            return dt.strftime("%Y-%m-%d %H:%M:%S")
        except ValueError:
            continue
    return None


def parse_date_only(s):
    if not s or s.strip() == "":
        return None
    s = s.strip()
    for fmt in ["%m/%d/%Y %H:%M:%S", "%m/%d/%Y %I:%M:%S %p", "%d/%m/%Y %H:%M:%S", "%m/%d/%Y", "%d/%m/%Y"]:
        try:
            dt = datetime.strptime(s, fmt)
            return dt.strftime("%Y-%m-%d")
        except ValueError:
            continue
    return None


def parse_config_date(s):
    if not s or s.strip() == "":
        return None
    s = s.strip()
    formats = [
        "%m/%d/%Y %I:%M:%S %p",
        "%m/%d/%Y %H:%M:%S",
        "%d/%m/%Y %H:%M:%S",
        "%Y-%m-%dT%H:%M:%S",
    ]
    for fmt in formats:
        try:
            dt = datetime.strptime(s, fmt)
            return dt.strftime("%Y-%m-%d %H:%M:%S")
        except ValueError:
            continue
    return None


def safe_decimal(val):
    try:
        v = float(str(val).replace(",", "."))
        return str(v)
    except (ValueError, TypeError):
        return "0"


def safe_percent(val):
    try:
        return str(float(str(val).replace("%", "").replace(",", ".")))
    except (ValueError, TypeError):
        return "0"


def main():
    # Read registro de horas from saved JSON file
    horas_file = "/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-mhcppqatujqe.txt"

    with open(horas_file, "r") as f:
        horas_json = json.load(f)

    horas_rows = horas_json["values"][1:]  # skip header
    print(f"Loaded {len(horas_rows)} registro de horas rows", file=sys.stderr)
    print(f"Loaded {len(CONFIGURACIONES_DATA)} configuraciones rows", file=sys.stderr)
    print(f"Loaded {len(RECARGOS_DATA)} recargos rows", file=sys.stderr)
    print(f"Loaded {len(COMPENSATORIOS_DATA)} compensatorios rows", file=sys.stderr)

    output_file = "/home/user/asmetales-cmms-erp/backend/src/database/appsheet-migration/phase6-horas-configuraciones.sql"

    with open(output_file, "w") as f:
        f.write("-- ============================================================\n")
        f.write("-- Phase 6: Registro de horas + Configuraciones + Recargos + Compensatorios\n")
        f.write("-- FINAL MIGRATION PHASE\n")
        f.write(f"-- Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
        f.write("-- ============================================================\n\n")
        f.write("BEGIN;\n\n")

        # ============ TABLE 1: registro_horas ============
        f.write("-- ============================================================\n")
        f.write("-- Table 1: registro_horas (Time Tracking from AdvancedShiftMonitor)\n")
        f.write("-- ============================================================\n\n")

        f.write("""CREATE TABLE IF NOT EXISTS registro_horas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    empresa_id UUID NOT NULL,
    empleado_ref VARCHAR(100),
    centro_costo_ref VARCHAR(100),
    fecha_hora_inicio TIMESTAMP,
    fecha_hora_final TIMESTAMP,
    hospedaje BOOLEAN DEFAULT FALSE,
    horas_trabajadas DECIMAL(8,2) DEFAULT 0,
    horas_extras_nocturnas_tempranas DECIMAL(8,2) DEFAULT 0,
    horas_extras_diurnas_tempranas DECIMAL(8,2) DEFAULT 0,
    horas_extras_diurnas_tardias DECIMAL(8,2) DEFAULT 0,
    horas_extras_nocturnas_tardias DECIMAL(8,2) DEFAULT 0,
    horas_trabajadas_festivo DECIMAL(8,2) DEFAULT 0,
    horas_extras_nocturnas_tempranas_festivo DECIMAL(8,2) DEFAULT 0,
    horas_extras_diurnas_tempranas_festivo DECIMAL(8,2) DEFAULT 0,
    horas_extras_diurnas_tardias_festivo DECIMAL(8,2) DEFAULT 0,
    horas_extras_nocturnas_tardias_festivo DECIMAL(8,2) DEFAULT 0,
    appsheet_row_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);\n\n""")

        f.write("DELETE FROM registro_horas WHERE empresa_id = '{}';\n\n".format(EMPRESA_ID))

        count_horas = 0
        for row in horas_rows:
            if len(row) < 2:
                continue
            row_id = row[0] if len(row) > 0 else ""
            empleado = row[1] if len(row) > 1 else ""
            centro_costo = row[2] if len(row) > 2 else ""
            fecha_inicio = parse_datetime_flexible(row[3]) if len(row) > 3 else None
            fecha_final = parse_datetime_flexible(row[4]) if len(row) > 4 else None
            hospedaje = "TRUE" if len(row) > 5 and str(row[5]).upper() == "TRUE" else "FALSE"
            horas_trab = safe_decimal(row[6]) if len(row) > 6 else "0"
            hen_temp = safe_decimal(row[7]) if len(row) > 7 else "0"
            hed_temp = safe_decimal(row[8]) if len(row) > 8 else "0"
            hed_tard = safe_decimal(row[9]) if len(row) > 9 else "0"
            hen_tard = safe_decimal(row[10]) if len(row) > 10 else "0"
            ht_fest = safe_decimal(row[11]) if len(row) > 11 else "0"
            hen_temp_fest = safe_decimal(row[12]) if len(row) > 12 else "0"
            hed_temp_fest = safe_decimal(row[13]) if len(row) > 13 else "0"
            hed_tard_fest = safe_decimal(row[14]) if len(row) > 14 else "0"
            hen_tard_fest = safe_decimal(row[15]) if len(row) > 15 else "0"

            fi = f"'{fecha_inicio}'" if fecha_inicio else "NULL"
            ff = f"'{fecha_final}'" if fecha_final else "NULL"

            f.write(f"INSERT INTO registro_horas (empresa_id, empleado_ref, centro_costo_ref, fecha_hora_inicio, fecha_hora_final, hospedaje, horas_trabajadas, horas_extras_nocturnas_tempranas, horas_extras_diurnas_tempranas, horas_extras_diurnas_tardias, horas_extras_nocturnas_tardias, horas_trabajadas_festivo, horas_extras_nocturnas_tempranas_festivo, horas_extras_diurnas_tempranas_festivo, horas_extras_diurnas_tardias_festivo, horas_extras_nocturnas_tardias_festivo, appsheet_row_id) VALUES ('{EMPRESA_ID}', {esc(empleado)}, {esc(centro_costo)}, {fi}, {ff}, {hospedaje}, {horas_trab}, {hen_temp}, {hed_temp}, {hed_tard}, {hen_tard}, {ht_fest}, {hen_temp_fest}, {hed_temp_fest}, {hed_tard_fest}, {hen_tard_fest}, {esc(row_id)});\n")
            count_horas += 1

        f.write(f"\n-- Inserted {count_horas} registro_horas rows\n\n")

        # ============ TABLE 2: configuraciones_equipo ============
        f.write("-- ============================================================\n")
        f.write("-- Table 2: configuraciones_equipo (Backhus Machine Configurations)\n")
        f.write("-- ============================================================\n\n")

        f.write("""CREATE TABLE IF NOT EXISTS configuraciones_equipo (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    empresa_id UUID NOT NULL,
    tipo VARCHAR(200),
    equipo_ref VARCHAR(100),
    cliente_ref VARCHAR(100),
    cliente_nombre VARCHAR(300),
    imagen VARCHAR(500),
    observaciones TEXT,
    fecha_registro TIMESTAMP,
    cotizacion_ref VARCHAR(100),
    detalles_cotizados TEXT,
    cotizacion_actualizada TEXT,
    appsheet_row_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);\n\n""")

        f.write("DELETE FROM configuraciones_equipo WHERE empresa_id = '{}';\n\n".format(EMPRESA_ID))

        count_config = 0
        for row in CONFIGURACIONES_DATA:
            row_id = row[0]
            tipo = row[1]
            equipo_ref = row[2]
            cliente_ref = row[3]
            imagen = row[4]
            observaciones = row[5]
            fecha_reg = parse_config_date(row[6]) if len(row) > 6 else None
            cotizacion_ref = row[7] if len(row) > 7 else ""
            detalles_cotizados = row[8] if len(row) > 8 else ""
            cotizacion_actualizada = row[9] if len(row) > 9 else ""

            cliente_nombre = CLIENT_UUID_MAP.get(cliente_ref, "DESCONOCIDO")
            fr = f"'{fecha_reg}'" if fecha_reg else "NULL"

            f.write(f"INSERT INTO configuraciones_equipo (empresa_id, tipo, equipo_ref, cliente_ref, cliente_nombre, imagen, observaciones, fecha_registro, cotizacion_ref, detalles_cotizados, cotizacion_actualizada, appsheet_row_id) VALUES ('{EMPRESA_ID}', {esc(tipo)}, {esc(equipo_ref)}, {esc(cliente_ref)}, {esc(cliente_nombre)}, {esc(imagen)}, {esc(observaciones)}, {fr}, {esc(cotizacion_ref)}, {esc(detalles_cotizados)}, {esc(cotizacion_actualizada)}, {esc(row_id)});\n")
            count_config += 1

        f.write(f"\n-- Inserted {count_config} configuraciones_equipo rows\n\n")

        # ============ TABLE 3: recargos_horas_extra ============
        f.write("-- ============================================================\n")
        f.write("-- Table 3: recargos_horas_extra (Colombian Overtime Surcharges)\n")
        f.write("-- ============================================================\n\n")

        f.write("""CREATE TABLE IF NOT EXISTS recargos_horas_extra (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    empresa_id UUID NOT NULL,
    concepto VARCHAR(200) NOT NULL,
    porcentaje DECIMAL(6,2) NOT NULL,
    fecha_aplicacion DATE,
    appsheet_row_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);\n\n""")

        f.write("DELETE FROM recargos_horas_extra WHERE empresa_id = '{}';\n\n".format(EMPRESA_ID))

        count_recargos = 0
        for row in RECARGOS_DATA:
            row_id = row[0]
            concepto = row[1]
            porcentaje = safe_percent(row[2])
            fecha_app = parse_date_only(row[3])
            fa = f"'{fecha_app}'" if fecha_app else "NULL"

            f.write(f"INSERT INTO recargos_horas_extra (empresa_id, concepto, porcentaje, fecha_aplicacion, appsheet_row_id) VALUES ('{EMPRESA_ID}', {esc(concepto)}, {porcentaje}, {fa}, {esc(row_id)});\n")
            count_recargos += 1

        f.write(f"\n-- Inserted {count_recargos} recargos_horas_extra rows\n\n")

        # ============ TABLE 4: compensatorios ============
        f.write("-- ============================================================\n")
        f.write("-- Table 4: compensatorios (Employee Compensatory Time Off)\n")
        f.write("-- ============================================================\n\n")

        f.write("""CREATE TABLE IF NOT EXISTS compensatorios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    empresa_id UUID NOT NULL,
    empleado_ref VARCHAR(100),
    tipo VARCHAR(100),
    fecha_salida TIMESTAMP,
    horas DECIMAL(8,2) DEFAULT 0,
    fecha_regreso TIMESTAMP,
    aprobado BOOLEAN DEFAULT FALSE,
    appsheet_row_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);\n\n""")

        f.write("DELETE FROM compensatorios WHERE empresa_id = '{}';\n\n".format(EMPRESA_ID))

        count_comp = 0
        for row in COMPENSATORIOS_DATA:
            row_id = row[0]
            empleado = row[1]
            tipo = row[2]
            fecha_salida = parse_datetime_flexible(row[3])
            horas = safe_decimal(row[4])
            fecha_regreso = parse_datetime_flexible(row[5])
            aprobado = "TRUE" if str(row[6]).upper() == "TRUE" else "FALSE"

            fs = f"'{fecha_salida}'" if fecha_salida else "NULL"
            fr = f"'{fecha_regreso}'" if fecha_regreso else "NULL"

            f.write(f"INSERT INTO compensatorios (empresa_id, empleado_ref, tipo, fecha_salida, horas, fecha_regreso, aprobado, appsheet_row_id) VALUES ('{EMPRESA_ID}', {esc(empleado)}, {esc(tipo)}, {fs}, {horas}, {fr}, {aprobado}, {esc(row_id)});\n")
            count_comp += 1

        f.write(f"\n-- Inserted {count_comp} compensatorios rows\n\n")

        # ============ VERIFICATION ============
        f.write("-- ============================================================\n")
        f.write("-- Verification Queries\n")
        f.write("-- ============================================================\n\n")

        f.write("SELECT 'registro_horas' AS tabla, COUNT(*) AS total FROM registro_horas WHERE empresa_id = '{}';\n".format(EMPRESA_ID))
        f.write("SELECT 'configuraciones_equipo' AS tabla, COUNT(*) AS total FROM configuraciones_equipo WHERE empresa_id = '{}';\n".format(EMPRESA_ID))
        f.write("SELECT 'recargos_horas_extra' AS tabla, COUNT(*) AS total FROM recargos_horas_extra WHERE empresa_id = '{}';\n".format(EMPRESA_ID))
        f.write("SELECT 'compensatorios' AS tabla, COUNT(*) AS total FROM compensatorios WHERE empresa_id = '{}';\n\n".format(EMPRESA_ID))

        f.write("COMMIT;\n")

    print(f"\nSQL generated: {output_file}", file=sys.stderr)
    print(f"  registro_horas: {count_horas}", file=sys.stderr)
    print(f"  configuraciones_equipo: {count_config}", file=sys.stderr)
    print(f"  recargos_horas_extra: {count_recargos}", file=sys.stderr)
    print(f"  compensatorios: {count_comp}", file=sys.stderr)
    print(f"  TOTAL: {count_horas + count_config + count_recargos + count_comp}", file=sys.stderr)


if __name__ == "__main__":
    main()
