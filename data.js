var APP_DATA = {
  "scenes": [
    {
      "id": "0-360_01-reception-lobby",
      "name": "360_01 Reception Lobby",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "yaw": 0.0013572516414388502,
        "pitch": 0.009398784133836102,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.5516419255629268,
          "pitch": 0.10624573596824405,
          "rotation": 0,
          "target": "2-360_02-reception-lounge"
        },
        {
          "yaw": 3.1327486610724975,
          "pitch": 0.20462066993665573,
          "rotation": 0,
          "target": "1-360_00-outside-01"
        },
        {
          "yaw": 0.7106654854429504,
          "pitch": 0.14109467293149613,
          "rotation": 0,
          "target": "3-360_03-reception-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-360_00-outside-01",
      "name": "360_00 Outside 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.130139241583988,
          "pitch": -0.04144792769468353,
          "rotation": 0,
          "target": "0-360_01-reception-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-360_02-reception-lounge",
      "name": "360_02 Reception Lounge",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.088955058310612,
          "pitch": 0.16726351715582233,
          "rotation": 0,
          "target": "0-360_01-reception-lobby"
        },
        {
          "yaw": -1.536895926974923,
          "pitch": 0.2383825385274747,
          "rotation": 0,
          "target": "3-360_03-reception-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-360_03-reception-hall",
      "name": "360_03 Reception Hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.0139875595911745,
          "pitch": 0.15420499537042787,
          "rotation": 0,
          "target": "2-360_02-reception-lounge"
        },
        {
          "yaw": -2.2852346894961038,
          "pitch": 0.13762873410239784,
          "rotation": 0,
          "target": "0-360_01-reception-lobby"
        },
        {
          "yaw": -2.6072348797873968,
          "pitch": 0.010550939448982888,
          "rotation": 0,
          "target": "1-360_00-outside-01"
        },
        {
          "yaw": 1.5982814189646426,
          "pitch": 0.21430068058483975,
          "rotation": 0,
          "target": "4-360_04-reception-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-360_04-reception-bar",
      "name": "360_04 Reception Bar",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1028497182405026,
          "pitch": 0.2597242023697639,
          "rotation": 0,
          "target": "3-360_03-reception-hall"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
