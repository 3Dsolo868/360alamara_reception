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
        "yaw": 0.01679559529913277,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.5158341098984192,
          "pitch": 0.3661187654553313,
          "rotation": 0,
          "target": "1-360_02-reception-lounge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-360_02-reception-lounge",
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
          "yaw": 3.060559635022731,
          "pitch": 0.34167851299524266,
          "rotation": 0,
          "target": "0-360_01-reception-lobby"
        },
        {
          "yaw": -1.572755177407478,
          "pitch": 0.40706878006030145,
          "rotation": 0,
          "target": "2-360_03-reception-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-360_03-reception-hall",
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
          "yaw": -3.0882966757510264,
          "pitch": 0.35720328933295775,
          "rotation": 0,
          "target": "1-360_02-reception-lounge"
        },
        {
          "yaw": -2.1635466258430167,
          "pitch": 0.25636605303563087,
          "rotation": 0,
          "target": "0-360_01-reception-lobby"
        },
        {
          "yaw": 1.6106046899879836,
          "pitch": 0.2722827631230995,
          "rotation": 0,
          "target": "3-360_04-reception-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-360_04-reception-bar",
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
          "yaw": -3.08852568108051,
          "pitch": 0.34012297874518005,
          "rotation": 0,
          "target": "2-360_03-reception-hall"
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
