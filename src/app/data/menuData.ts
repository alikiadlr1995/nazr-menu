import { MenuData } from "../types/menu";

export const menuData: MenuData =[
  {
    "id": 53,
    "id_parent": 0,
    "Note": "",
    "Special": false,
    "CanHeader": true,
    "FirestPag": true,
    "IconUrl": "",
    "title": "نذر فرهنگي و رسانه",
    "slug": "nazr - farhangiresaneh",
    "is_discrete": false,
    "unit_price": 0,
    "description": "نذر فرهنگي و رسانه",
    "fields": {
      "name": {
        "display": true,
        "required": false,
        "type": "string",
        "title": "نام و نام خانوادگی"
      },
      "phone": {
        "display": true,
        "required": true,
        "type": "mobile",
        "title": "شماره همراه"
      },
      "price": {
        "display": true,
        "required": true,
        "type": "integer",
        "title": "مبلغ نذر"
      },
      "address": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "آدرس"
      },
      "father_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام پدر"
      },
      "child_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام فرزند"
      },
      "city": {
        "display": false,
        "required": false,
        "title": "شهر",
        "type": "combo"
      },
      "province": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "استان"
      },
      "country": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "کشور"
      },
      "sex": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "جنسیت"
      }
    },
    "children": [
      {
        "id": 54,
        "id_parent": 53,
        "Note": "",
        "Special": false,
        "CanHeader": false,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر حجاب",
        "slug": "nazr - farhangi - hejab",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر حجاب",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": [
          {
            "id": 88,
            "id_parent": 53,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "نذر فعاليت هاي تبليغي و ترويجي",
            "slug": "nazr - farhangi - tablighvatarvij",
            "is_discrete": false,
            "unit_price": 0,
            "description": "نذر فعاليت هاي تبليغي و ترويجي",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": []
          },
          {
            "id": 89,
            "id_parent": 53,
            "Note": "",
            "Special": false,
            "CanHeader": true,
            "FirestPag": false,
            "IconUrl": "",
            "title": "نذر کتاب",
            "slug": "nazr - farhangi - entesharrayganketab",
            "is_discrete": false,
            "unit_price": 0,
            "description": "نذر کتاب",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": [
              {
                "id": 122,
                "id_parent": 89,
                "Note": "",
                "Special": false,
                "CanHeader": false,
                "FirestPag": false,
                "IconUrl": "",
                "title": "بر اساس هر جلد کتاب براي کودکان و نوجوانان",
                "slug": "nazr - farhangi - entesharrayganketab - basedonchildbook ",
                "is_discrete": true,
                "unit_price": 150000,
                "description": "بر اساس هر جلد کتاب براي کودکان و نوجوانان",
                "fields": {
                  "name": {
                    "display": true,
                    "required": false,
                    "type": "string",
                    "title": "نام و نام خانوادگی"
                  },
                  "phone": {
                    "display": true,
                    "required": true,
                    "type": "mobile",
                    "title": "شماره همراه"
                  },
                  "price": {
                    "display": true,
                    "required": true,
                    "type": "integer",
                    "title": "مبلغ نذر"
                  },
                  "address": {
                    "display": false,
                    "required": false,
                    "type": "string",
                    "title": "آدرس"
                  },
                  "father_name": {
                    "display": false,
                    "required": false,
                    "type": "string",
                    "title": "نام پدر"
                  },
                  "child_name": {
                    "display": false,
                    "required": false,
                    "type": "string",
                    "title": "نام فرزند"
                  },
                  "city": {
                    "display": false,
                    "required": false,
                    "title": "شهر",
                    "type": "combo"
                  },
                  "province": {
                    "display": false,
                    "required": false,
                    "type": "combo",
                    "title": "استان"
                  },
                  "country": {
                    "display": false,
                    "required": false,
                    "type": "combo",
                    "title": "کشور"
                  },
                  "sex": {
                    "display": false,
                    "required": false,
                    "type": "combo",
                    "title": "جنسیت"
                  }
                },
                "children": null
              },
              {
                "id": 123,
                "id_parent": 89,
                "Note": "",
                "Special": false,
                "CanHeader": false,
                "FirestPag": false,
                "IconUrl": "",
                "title": "بر اساس هر جلد کتاب براي بزرگسالان",
                "slug": "nazr - farhangi - entesharrayganketab - basedonadultbook ",
                "is_discrete": true,
                "unit_price": 200000,
                "description": "بر اساس هر جلد کتاب براي بزرگسالان",
                "fields": {
                  "name": {
                    "display": true,
                    "required": false,
                    "type": "string",
                    "title": "نام و نام خانوادگی"
                  },
                  "phone": {
                    "display": true,
                    "required": true,
                    "type": "mobile",
                    "title": "شماره همراه"
                  },
                  "price": {
                    "display": true,
                    "required": true,
                    "type": "integer",
                    "title": "مبلغ نذر"
                  },
                  "address": {
                    "display": false,
                    "required": false,
                    "type": "string",
                    "title": "آدرس"
                  },
                  "father_name": {
                    "display": false,
                    "required": false,
                    "type": "string",
                    "title": "نام پدر"
                  },
                  "child_name": {
                    "display": false,
                    "required": false,
                    "type": "string",
                    "title": "نام فرزند"
                  },
                  "city": {
                    "display": false,
                    "required": false,
                    "title": "شهر",
                    "type": "combo"
                  },
                  "province": {
                    "display": false,
                    "required": false,
                    "type": "combo",
                    "title": "استان"
                  },
                  "country": {
                    "display": false,
                    "required": false,
                    "type": "combo",
                    "title": "کشور"
                  },
                  "sex": {
                    "display": false,
                    "required": false,
                    "type": "combo",
                    "title": "جنسیت"
                  }
                },
                "children": []
              }
            ]
          }
        ]
      },
      {
        "id": 107,
        "id_parent": 53,
        "Note": "",
        "Special": false,
        "CanHeader": false,
        "FirestPag": false,
        "IconUrl": "",
        "title": "فعاليتهاي حرم مطهر رضوي در فضاي مجازي",
        "slug": "nazr - farhangi - faaliyatharamfazayemajazi",
        "is_discrete": false,
        "unit_price": 0,
        "description": "فعاليتهاي حرم مطهر رضوي در فضاي مجازي",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      }
    ]
  },
  {
    "id": 60,
    "id_parent": 0,
    "Note": "",
    "Special": false,
    "CanHeader": true,
    "FirestPag": true,
    "IconUrl": "",
    "title": "نذر درمان و سلامت",
    "slug": "nazr - darman",
    "is_discrete": false,
    "unit_price": 0,
    "description": "نذر درمان و سلامت",
    "fields": {
      "name": {
        "display": true,
        "required": false,
        "type": "string",
        "title": "نام و نام خانوادگی"
      },
      "phone": {
        "display": true,
        "required": true,
        "type": "mobile",
        "title": "شماره همراه"
      },
      "price": {
        "display": true,
        "required": true,
        "type": "integer",
        "title": "مبلغ نذر"
      },
      "address": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "آدرس"
      },
      "father_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام پدر"
      },
      "child_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام فرزند"
      },
      "city": {
        "display": false,
        "required": false,
        "title": "شهر",
        "type": "combo"
      },
      "province": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "استان"
      },
      "country": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "کشور"
      },
      "sex": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "جنسیت"
      }
    },
    "children": [
      {
        "id": 44,
        "id_parent": 60,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر دارالشفاء و درمان حضرت رضا (ع)",
        "slug": "nazr - darman - darolshafa",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر دارالشفاء و درمان حضرت رضا (ع)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      }
    ]
  },
  {
    "id": 78,
    "id_parent": 0,
    "Note": "",
    "Special": false,
    "CanHeader": false,
    "FirestPag": true,
    "IconUrl": "",
    "title": "نذورات خاص حرم مطهر",
    "slug": "nazr - nozoratharam",
    "is_discrete": false,
    "unit_price": 0,
    "description": "نذورات خاص حرم مطهر",
    "fields": {
      "name": {
        "display": true,
        "required": false,
        "type": "string",
        "title": "نام و نام خانوادگی"
      },
      "phone": {
        "display": true,
        "required": true,
        "type": "mobile",
        "title": "شماره همراه"
      },
      "price": {
        "display": true,
        "required": true,
        "type": "integer",
        "title": "مبلغ نذر"
      },
      "address": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "آدرس"
      },
      "father_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام پدر"
      },
      "child_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام فرزند"
      },
      "city": {
        "display": false,
        "required": false,
        "title": "شهر",
        "type": "combo"
      },
      "province": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "استان"
      },
      "country": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "کشور"
      },
      "sex": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "جنسیت"
      }
    },
    "children": [
      {
        "id": 2,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر مهمانسراي حضرت رضا (ع)",
        "slug": "nazr - nozoratharam - mehmansara",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر مهمانسراي حضرت رضا (ع)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": [
          {
            "id": 114,
            "id_parent": 2,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "بر اساس ميانگين هزينه هر وعده غذايي",
            "slug": "nazr - nozoratharam - mehmansara - basedonmeal ",
            "is_discrete": true,
            "unit_price": 1100000,
            "description": "بر اساس ميانگين هزينه هر وعده غذايي",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          },
          {
            "id": 150,
            "id_parent": 2,
            "Note": "",
            "Special": false,
            "CanHeader": true,
            "FirestPag": false,
            "IconUrl": "",
            "title": "صبحانه زائر",
            "slug": "sobhaneh ",
            "is_discrete": false,
            "unit_price": 0,
            "description": "صبحانه زائر",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          },
          {
            "id": 151,
            "id_parent": 2,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "براساس وعده صبحانه",
            "slug": "vadeh sobhneh",
            "is_discrete": true,
            "unit_price": 250000,
            "description": "براساس وعده صبحانه",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          }
        ]
      },
      {
        "id": 3,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر دام",
        "slug": "nazr - nozoratharam - gosfand",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر دام",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": [
          {
            "id": 115,
            "id_parent": 3,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "بر اساس دام، ميانگين هزينة هر رأس دام",
            "slug": "nazr - nozoratharam - mehmansara - basedonsheep ",
            "is_discrete": true,
            "unit_price": 84000000,
            "description": "بر اساس دام، ميانگين هزينة هر رأس دام",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          }
        ]
      },
      {
        "id": 6,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر بنا، توسعه حرم مطهر رضا (ع)",
        "slug": "nazr - nozoratharam - toseharam",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر بنا، توسعه حرم مطهر رضا (ع)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 9,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر فرش هاي حرم مطهر",
        "slug": "nazr - nozoratharam - farsh",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر فرش هاي حرم مطهر",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": [
          {
            "id": 116,
            "id_parent": 9,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "هر مترمربع فرش ماشيني",
            "slug": "nazr - nozoratharam - farsh - basedoncarpetmeter ",
            "is_discrete": true,
            "unit_price": 8000000,
            "description": "هر مترمربع فرش ماشيني",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          },
          {
            "id": 117,
            "id_parent": 9,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "قطعة 6 متري فرش ماشيني",
            "slug": "nazr - nozoratharam - farsh - basedon6metermachinewovencarpet ",
            "is_discrete": true,
            "unit_price": 50000000,
            "description": "قطعة 6 متري فرش ماشيني",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          },
          {
            "id": 118,
            "id_parent": 9,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "قطعة 6 متري فرش دستباف",
            "slug": "nazr - nozoratharam - farsh - basedon6meterhandmadecarpet ",
            "is_discrete": true,
            "unit_price": 870000000,
            "description": "قطعة 6 متري فرش دستباف",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          }
        ]
      },
      {
        "id": 19,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر وسايل نقل و انتقال(ويلچر ، ماشين برقي و ...)",
        "slug": "nazr - nozoratharam - vasayelnaghloenteghal",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر وسايل نقل و انتقال(ويلچر ، ماشين برقي و ...)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 24,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر روشنايي حرم مطهر رضا (ع)",
        "slug": "nazr - nozoratharam - lighting",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر روشنايي حرم مطهر رضا (ع)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 46,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر قرآن مخصوص حرم مطهر حضرت رضا (ع)",
        "slug": "nazr - nozoratharam - ghoranharam",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر قرآن مخصوص حرم مطهر حضرت رضا (ع)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": [
          {
            "id": 111,
            "id_parent": 46,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "بر اساس جلد وزيري، ميانگين هدية هر جلد وزيري",
            "slug": "nazr - nozoratharam - ghoranharam - basedonvaziricover ",
            "is_discrete": true,
            "unit_price": 1100000,
            "description": "بر اساس جلد وزيري، ميانگين هدية هر جلد وزيري",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          },
          {
            "id": 112,
            "id_parent": 46,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "بر اساس جلد رحلي، ميانگين هدية هر جلد رحلي",
            "slug": "nazr - nozoratharam - ghoranharam - basedonrahlicover ",
            "is_discrete": true,
            "unit_price": 1500000,
            "description": "بر اساس جلد رحلي، ميانگين هدية هر جلد رحلي",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          },
          {
            "id": 113,
            "id_parent": 46,
            "Note": "",
            "Special": false,
            "CanHeader": false,
            "FirestPag": false,
            "IconUrl": "",
            "title": "بر اساس مراسمات قرآني (قرائت - روخواني و ...)",
            "slug": "nazr - nozoratharam - ghoranharam - basedonrahlicover ",
            "is_discrete": false,
            "unit_price": 0,
            "description": "بر اساس مراسمات قرآني (قرائت - روخواني و ...)",
            "fields": {
              "name": {
                "display": true,
                "required": false,
                "type": "string",
                "title": "نام و نام خانوادگی"
              },
              "phone": {
                "display": true,
                "required": true,
                "type": "mobile",
                "title": "شماره همراه"
              },
              "price": {
                "display": true,
                "required": true,
                "type": "integer",
                "title": "مبلغ نذر"
              },
              "address": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "آدرس"
              },
              "father_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام پدر"
              },
              "child_name": {
                "display": false,
                "required": false,
                "type": "string",
                "title": "نام فرزند"
              },
              "city": {
                "display": false,
                "required": false,
                "title": "شهر",
                "type": "combo"
              },
              "province": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "استان"
              },
              "country": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "کشور"
              },
              "sex": {
                "display": false,
                "required": false,
                "type": "combo",
                "title": "جنسیت"
              }
            },
            "children": null
          }
        ]
      },
      {
        "id": 51,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر کتب و ادعيه",
        "slug": "nazr - nozoratharam - ketab",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر کتب و ادعيه",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 55,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر گندم حرم مطهر",
        "slug": "nazr - nozoratharam - gandom",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر گندم حرم مطهر",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 68,
        "id_parent": 78,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "چايخانه حضرت رضا(ع)",
        "slug": "nazr - nozoratharam - chaykhanehazrat",
        "is_discrete": false,
        "unit_price": 0,
        "description": "چايخانه حضرت رضا(ع)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      }
    ]
  },
  {
    "id": 91,
    "id_parent": 0,
    "Note": "",
    "Special": false,
    "CanHeader": false,
    "FirestPag": true,
    "IconUrl": "",
    "title": "نذورات عمران و سازندگي",
    "slug": "nazr - omran",
    "is_discrete": false,
    "unit_price": 0,
    "description": "نذورات عمران و سازندگي",
    "fields": {
      "name": {
        "display": true,
        "required": false,
        "type": "string",
        "title": "نام و نام خانوادگی"
      },
      "phone": {
        "display": true,
        "required": true,
        "type": "mobile",
        "title": "شماره همراه"
      },
      "price": {
        "display": true,
        "required": true,
        "type": "integer",
        "title": "مبلغ نذر"
      },
      "address": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "آدرس"
      },
      "father_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام پدر"
      },
      "child_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام فرزند"
      },
      "city": {
        "display": false,
        "required": false,
        "title": "شهر",
        "type": "combo"
      },
      "province": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "استان"
      },
      "country": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "کشور"
      },
      "sex": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "جنسیت"
      }
    },
    "children": [
      {
        "id": 36,
        "id_parent": 91,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "کمک به ساخت و توسعه مساجد",
        "slug": "nazr - omran - toseehvasakhtmasajed ",
        "is_discrete": false,
        "unit_price": 0,
        "description": "کمک به ساخت و توسعه مساجد",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 47,
        "id_parent": 91,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر احداث زائر سرا و زائر شهر",
        "slug": "nazr - omran - ehdaszaersara",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر احداث زائر سرا و زائر شهر",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 50,
        "id_parent": 91,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر مجتمع هاي بين راهي",
        "slug": "nazr - omran - mojtamebeinrahi",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر مجتمع هاي بين راهي",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      }
    ]
  },
  {
    "id": 94,
    "id_parent": 0,
    "Note": "",
    "Special": false,
    "CanHeader": false,
    "FirestPag": true,
    "IconUrl": "",
    "title": "مشارکت ها",
    "slug": "nazr - mosharekat",
    "is_discrete": false,
    "unit_price": 0,
    "description": "مشارکت ها",
    "fields": {
      "name": {
        "display": true,
        "required": false,
        "type": "string",
        "title": "نام و نام خانوادگی"
      },
      "phone": {
        "display": true,
        "required": true,
        "type": "mobile",
        "title": "شماره همراه"
      },
      "price": {
        "display": true,
        "required": true,
        "type": "integer",
        "title": "مبلغ نذر"
      },
      "address": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "آدرس"
      },
      "father_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام پدر"
      },
      "child_name": {
        "display": false,
        "required": false,
        "type": "string",
        "title": "نام فرزند"
      },
      "city": {
        "display": false,
        "required": false,
        "title": "شهر",
        "type": "combo"
      },
      "province": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "استان"
      },
      "country": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "کشور"
      },
      "sex": {
        "display": false,
        "required": false,
        "type": "combo",
        "title": "جنسیت"
      }
    },
    "children": [
      {
        "id": 57,
        "id_parent": 94,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "نذر موکب هاي بين راهي(پذيرايي از زائرين)",
        "slug": "nazr - mosharekat - mokeb",
        "is_discrete": false,
        "unit_price": 0,
        "description": "نذر موکب هاي بين راهي(پذيرايي از زائرين)",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 99,
        "id_parent": 94,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "وقف مشارکتي بست زير سطحي شيخ بهايي",
        "slug": "nazr - oragh - bastsheyhkbahaei",
        "is_discrete": true,
        "unit_price": 10000000,
        "description": "وقف مشارکتي بست زير سطحي شيخ بهايي",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 102,
        "id_parent": 94,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "وقف مشارکتي ساخت مجتمع هاي بين راهي امام رضاع",
        "slug": "nazr - oragh - sakhtmojtamerefahibeinrahi",
        "is_discrete": true,
        "unit_price": 10000000,
        "description": "وقف مشارکتي ساخت مجتمع هاي بين راهي امام رضاع",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      },
      {
        "id": 126,
        "id_parent": 94,
        "Note": "",
        "Special": false,
        "CanHeader": true,
        "FirestPag": false,
        "IconUrl": "",
        "title": "وقف مشاركتي توسعه مهمانسراي حضرت رضا عليه السلام",
        "slug": "nazr - oragh - ashpazkhanehmarkazi",
        "is_discrete": true,
        "unit_price": 10000000,
        "description": "وقف مشاركتي توسعه مهمانسراي حضرت رضا عليه السلام",
        "fields": {
          "name": {
            "display": true,
            "required": false,
            "type": "string",
            "title": "نام و نام خانوادگی"
          },
          "phone": {
            "display": true,
            "required": true,
            "type": "mobile",
            "title": "شماره همراه"
          },
          "price": {
            "display": true,
            "required": true,
            "type": "integer",
            "title": "مبلغ نذر"
          },
          "address": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "آدرس"
          },
          "father_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام پدر"
          },
          "child_name": {
            "display": false,
            "required": false,
            "type": "string",
            "title": "نام فرزند"
          },
          "city": {
            "display": false,
            "required": false,
            "title": "شهر",
            "type": "combo"
          },
          "province": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "استان"
          },
          "country": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "کشور"
          },
          "sex": {
            "display": false,
            "required": false,
            "type": "combo",
            "title": "جنسیت"
          }
        },
        "children": []
      }
    ]
  }
]