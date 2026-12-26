const lab = {
  "cases": [
    {
      "name": "Masked loss",
      "note": "Recovered lost A03 and received A04 twice. Compare its raw count with its distinct rows.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 13,
              "latest": 15,
              "missing": [
                "A03"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": [
                "A04"
              ]
            }
          },
          "baseline": true,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": [
                "A04"
              ]
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": [
                "A04"
              ]
            }
          },
          "baseline": false,
          "equal": false
        }
      ],
      "writes": [
        1,
        0
      ],
      "early": null
    },
    {
      "name": "Common loss",
      "note": "Both stores missed B02. Even exact agreement between the stores misses this loss.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 13,
              "logical": 13,
              "latest": 15,
              "missing": [
                "B02"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 13,
              "logical": 13,
              "latest": 15,
              "missing": [
                "B02"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        }
      ],
      "writes": [
        2,
        0
      ],
      "early": null
    },
    {
      "name": "Late arrival",
      "note": "B06 was appended after B05 but carries event minute 2. The earlier cut ended at B05. Extend it to B06 and check again.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 13,
              "logical": 13,
              "latest": 15,
              "missing": [
                "B06"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        }
      ],
      "writes": [
        1,
        0
      ],
      "early": {
        "cut": {
          "A": 8,
          "B": 5
        },
        "evidence": true,
        "safe": true,
        "writes": 0,
        "expired": [],
        "stores": {
          "active": {
            "raw": 13,
            "logical": 13,
            "latest": 15,
            "missing": [],
            "extra": [],
            "wrong": [],
            "conflict": [],
            "repeats": []
          },
          "recovered": {
            "raw": 13,
            "logical": 13,
            "latest": 15,
            "missing": [],
            "extra": [],
            "wrong": [],
            "conflict": [],
            "repeats": []
          }
        },
        "baseline": true,
        "equal": true
      }
    },
    {
      "name": "Retention gap",
      "note": "The manifest proves A03 is missing, but its replay body expired. Neither replica is a repair authority.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [
            "A03"
          ],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 13,
              "logical": 13,
              "latest": 15,
              "missing": [
                "A03"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [
            "A03"
          ],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 13,
              "logical": 13,
              "latest": 15,
              "missing": [
                "A03"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [
            "A03"
          ],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 13,
              "logical": 13,
              "latest": 15,
              "missing": [
                "A03"
              ],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    },
    {
      "name": "Conflict",
      "note": "Two versions of A04 disagree. Never pick a winner by arrival order.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 15,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [
                "A04"
              ],
              "conflict": [
                "A04"
              ],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 15,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [
                "A04"
              ],
              "conflict": [
                "A04"
              ],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 15,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [
                "A04"
              ],
              "conflict": [
                "A04"
              ],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    },
    {
      "name": "Unexpected ID",
      "note": "X03 claims slot A03 alongside the real event. Investigate the producer.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 15,
              "latest": 15,
              "missing": [],
              "extra": [
                "X03"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 15,
              "latest": 15,
              "missing": [],
              "extra": [
                "X03"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 15,
              "latest": 15,
              "missing": [],
              "extra": [
                "X03"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": false,
          "equal": false
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    },
    {
      "name": "Wrong payload",
      "note": "A03 has the right ID and time but the wrong reading.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [
                "A03"
              ],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [
                "A03"
              ],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [
                "A03"
              ],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": false
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    },
    {
      "name": "Missing evidence",
      "note": "The manifest lost B02. Agreement cannot establish completeness.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": false,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [
                "B02"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [
                "B02"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": false,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [
                "B02"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [
                "B02"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": false,
          "safe": false,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [
                "B02"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [
                "B02"
              ],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    },
    {
      "name": "Repeat delivery",
      "note": "Identical copies survive in raw storage. The reader collapses exact repeats.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": [
                "A04"
              ]
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": [
                "A04"
              ]
            }
          },
          "baseline": false,
          "equal": false
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 15,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": [
                "A04"
              ]
            }
          },
          "baseline": false,
          "equal": false
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    },
    {
      "name": "Clean",
      "note": "Each store contains every expected event once.",
      "stages": [
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        },
        {
          "cut": {
            "A": 8,
            "B": 6
          },
          "evidence": true,
          "safe": true,
          "writes": 0,
          "expired": [],
          "stores": {
            "active": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            },
            "recovered": {
              "raw": 14,
              "logical": 14,
              "latest": 15,
              "missing": [],
              "extra": [],
              "wrong": [],
              "conflict": [],
              "repeats": []
            }
          },
          "baseline": true,
          "equal": true
        }
      ],
      "writes": [
        0,
        0
      ],
      "early": null
    }
  ],
  "sweep": {
    "safe": 40,
    "baseline_false_safe": 59,
    "baseline_false_block": 20,
    "equal_false_safe": 20,
    "equal_false_block": 20,
    "safe_false_safe": 0,
    "safe_false_block": 0,
    "unsafe": 80
  },
  "source": [
    [
      "A",
      1,
      "A01",
      1,
      "rpm=778",
      "7dae7ec75b34516a3004c50c14109a84595e55f26e9ef4c93f7c9aa0137780d2"
    ],
    [
      "A",
      2,
      "A02",
      3,
      "rpm=791",
      "c42069a41cea84ccf1bcbb16c21d98a78975c1929c319153644a6d55138994aa"
    ],
    [
      "A",
      3,
      "A03",
      5,
      "rpm=804",
      "c8b41ed47ce37c9b5d6cc78302f215445ed3b479efbfa016a514fc171c93b4d6"
    ],
    [
      "A",
      4,
      "A04",
      7,
      "rpm=817",
      "bc0cb4f79d8eef9a4e75238574ea8e34c5486e4046e6853ba73b6689bbf2c56f"
    ],
    [
      "A",
      5,
      "A05",
      9,
      "rpm=830",
      "7a3801188dc965f3797331d147a846a1c03fd8bde9ffe71e086cc6fcde7cb59b"
    ],
    [
      "A",
      6,
      "A06",
      11,
      "rpm=843",
      "eb0ec7c704c95dad38901b615e3d407855f9927060138ea826053659650d861a"
    ],
    [
      "A",
      7,
      "A07",
      13,
      "rpm=856",
      "70bc96101ca9415b3a463e83e8b6953ed6075aad9f1c68c5233df184f06aef83"
    ],
    [
      "A",
      8,
      "A08",
      15,
      "rpm=869",
      "da38b1d7ed07267a1bc4e4a091263c9bc8e4608da4deb57583cbc1e49e974a7c"
    ],
    [
      "B",
      1,
      "B01",
      2,
      "rpm=779",
      "8a1c51c9e36e1f549959244fbdc5365a9c2d4b7ea7c2eccb618e4c3f0e6037e4"
    ],
    [
      "B",
      2,
      "B02",
      4,
      "rpm=792",
      "790200b7e4dd8f8d7d8e3414983efb6bf62e971900f8b61793aea24067a63bcb"
    ],
    [
      "B",
      3,
      "B03",
      6,
      "rpm=805",
      "ed21b0279209065a498eeab52ce1358b050ccb2cd03759f727e72cf44317aefe"
    ],
    [
      "B",
      4,
      "B04",
      8,
      "rpm=818",
      "9f1bcc3ac4c3f0e8d6297b573d27880d5d254f185bc964040c2a3e2b403b7d60"
    ],
    [
      "B",
      5,
      "B05",
      10,
      "rpm=831",
      "75d51de353d311fe071aafa25906236051466ecc9b97acccdffaad7a707217bb"
    ],
    [
      "B",
      6,
      "B06",
      2,
      "rpm=844",
      "2d753d8852c1de49365935377d0ec711de29268772f59c9ab131fe80029e7c59"
    ]
  ]
};
