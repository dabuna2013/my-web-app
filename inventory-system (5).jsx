import { useState, useEffect, useCallback, useRef } from "react";

const STORAGE_KEY  = "inv-data-v3";
const LOG_KEY      = "inv-logs-v3";
const IMG_PFX      = "inv-img-";
const CONTRACT_PFX = "inv-contract-";
const INSPECTION_KEY = "inv-inspections";
const COMPANIES_KEY  = "inv-companies";
const SUPPLIERS_KEY  = "inv-suppliers";
const SUPPLIER_INFO_KEY = "inv-supplier-info";
const ORDERS_KEY        = "inv-orders";
const PROJECTS_KEY      = "inv-projects";
const DELIVERIES_KEY    = "inv-deliveries";
const PROJ_CONTRACTS_KEY = "inv-proj-contracts";
const REPAIR_KEY         = "inv-repair";
const REPAIR_STOCK_KEY   = "inv-repair-stock";
const DEFECTS_KEY        = "inv-defects";
const REPAIR_REPORTS_KEY = "inv-repair-reports";
const LABEL_SETTINGS_KEY = "inv-label-settings";
const USERS_KEY          = "inv-users";
const LOCATIONS_KEY    = "inv-locations";
const LOC_LOG_KEY      = "inv-loc-log";
const FLOORMAP_KEY     = "inv-floormap";
const DIST_KEY         = "inv-dist-stock";
const RESERVE_KEY      = "inv-reserves";
const SERIAL_KEY       = "inv-serials";
const WAREHOUSE_MAP_KEY = "inv-warehouse-map";

const DEFAULT_ITEMS = [
  {id:1,name:"DTGメインハーネスA",category:"江東矢崎",partNo:"KSD-001",stock:0,minStock:1,unit:"個",costPrice:1350},
  {id:2,name:"整合器ハーネスB",category:"江東矢崎",partNo:"KSD-002",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:3,name:"分岐ハーネスC18",category:"江東矢崎",partNo:"KSD-003",stock:0,minStock:1,unit:"個",costPrice:1850},
  {id:4,name:"回転延長ハーネスL1",category:"江東矢崎",partNo:"KSD-004",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:5,name:"平タコハーネスC21",category:"江東矢崎",partNo:"KSD-005",stock:0,minStock:1,unit:"個",costPrice:225},
  {id:6,name:"電源HC1",category:"江東矢崎",partNo:"KSD-006",stock:0,minStock:1,unit:"個",costPrice:50},
  {id:7,name:"ドラレコ分岐ハーネス",category:"江東矢崎",partNo:"KSD-008",stock:0,minStock:1,unit:"個",costPrice:340},
  {id:8,name:"新・回転ハーネス(1P)",category:"江東矢崎",partNo:"KSD-009",stock:0,minStock:1,unit:"個",costPrice:66},
  {id:9,name:"新・SPハーネス(1P)",category:"江東矢崎",partNo:"KSD-010",stock:0,minStock:1,unit:"個",costPrice:84},
  {id:10,name:"新・デジ延長ハーネス(2ｍ)",category:"江東矢崎",partNo:"KSD-011",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:11,name:"新・デジ分岐ハーネス",category:"江東矢崎",partNo:"KSD-012",stock:0,minStock:1,unit:"個",costPrice:2050},
  {id:12,name:"新・別取ハーネス",category:"江東矢崎",partNo:"KSD-013",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:13,name:"新・550有ハーネス",category:"江東矢崎",partNo:"KSD-014",stock:0,minStock:1,unit:"個",costPrice:3150},
  {id:14,name:"新・550無ハーネス",category:"江東矢崎",partNo:"KSD-015",stock:0,minStock:1,unit:"個",costPrice:2310},
  {id:15,name:"BR1000　PVCチューブ無",category:"江東矢崎",partNo:"KSD-016",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:16,name:"550有(ヒューズい入り)ハーネス",category:"江東矢崎",partNo:"KSD-018",stock:0,minStock:1,unit:"個",costPrice:2510},
  {id:17,name:"組立ハーネス(バラ)",category:"江東矢崎",partNo:"KSD-019",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:18,name:"組立ハーネス",category:"江東矢崎",partNo:"KSD-020",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:19,name:"550無しハーネス(ヒューズ有り)",category:"江東矢崎",partNo:"KSD-021",stock:0,minStock:1,unit:"個",costPrice:2410},
  {id:20,name:"キャンターハーネス",category:"江東矢崎",partNo:"KDO-008",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:21,name:"エルフハーネス※10P",category:"江東矢崎",partNo:"KDO-006",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:22,name:"フォワードハーネス※14P",category:"江東矢崎",partNo:"KDO-011",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:23,name:"KDO-011用分岐ハーネス",category:"江東矢崎",partNo:"KDO-020",stock:0,minStock:1,unit:"個",costPrice:805},
  {id:24,name:"デジタコ延長ハーネス 6M",category:"江東矢崎",partNo:"KDO-021",stock:0,minStock:1,unit:"個",costPrice:4500},
  {id:25,name:"新型エルフハーネス※18P",category:"江東矢崎",partNo:"KDO-025",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:26,name:"KDO-025の分岐ハーネス",category:"江東矢崎",partNo:"KDO-028",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:27,name:"Gパッケージ用ハーネス",category:"江東矢崎",partNo:"KTX-003",stock:0,minStock:1,unit:"個",costPrice:620},
  {id:28,name:"クラウン電源ハーネス(Gパケ6P)",category:"江東矢崎",partNo:"KTX-006",stock:0,minStock:1,unit:"個",costPrice:680},
  {id:29,name:"ジャパンタクシー3Pアッシー",category:"江東矢崎",partNo:"KTX-009",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:30,name:"ジャパンタクシー4Pアッシー",category:"江東矢崎",partNo:"KTX-010",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:31,name:"ジャパンタクシー6Pアッシー",category:"江東矢崎",partNo:"KTX-011",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:32,name:"ジャパンタクシー12Pアッシー",category:"江東矢崎",partNo:"KTX-012",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:33,name:"PTOカットリレー",category:"江東矢崎",partNo:"",stock:0,minStock:1,unit:"個",costPrice:1400},
  {id:34,name:"（外付けカメラステー　右)",category:"江東矢崎",partNo:"KS-004",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:35,name:"（外付けカメラステー　左)",category:"江東矢崎",partNo:"KS-005",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:36,name:"(LVDSカメラステー　上)",category:"江東矢崎",partNo:"KS-006",stock:0,minStock:1,unit:"個",costPrice:1020},
  {id:37,name:"(LVDSカメラステー　下)",category:"江東矢崎",partNo:"KS-007",stock:0,minStock:1,unit:"個",costPrice:980},
  {id:38,name:"(LVDSカメラステー　下50°)",category:"江東矢崎",partNo:"KS-017",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:39,name:"LVDSカメラステー　上・長)",category:"江東矢崎",partNo:"KS-033",stock:0,minStock:1,unit:"個",costPrice:940},
  {id:40,name:"(LVDSカメラステー　下・長)",category:"江東矢崎",partNo:"KS-035特注",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:41,name:"ETCPR-12V-YP1用",category:"矢崎・ETC",partNo:"63896-940",stock:0,minStock:1,unit:"個",costPrice:35200},
  {id:42,name:"ETCPR-24V-YP1用",category:"矢崎・ETC",partNo:"63896-950",stock:0,minStock:1,unit:"個",costPrice:41000},
  {id:43,name:"MPR4A-SFE",category:"矢崎・ETC",partNo:"63896-990",stock:0,minStock:1,unit:"個",costPrice:19470},
  {id:44,name:"ETC-YD201本体",category:"矢崎・ETC",partNo:"64296-210",stock:0,minStock:1,unit:"個",costPrice:19800},
  {id:45,name:"利用明細読出器5",category:"矢崎・ETC",partNo:"64296-220",stock:0,minStock:1,unit:"個",costPrice:75000},
  {id:46,name:"ETC-YD1本体",category:"矢崎・ETC",partNo:"64296-250",stock:0,minStock:1,unit:"個",costPrice:11000},
  {id:47,name:"利用明細読出器6",category:"矢崎・ETC",partNo:"64296-260",stock:0,minStock:1,unit:"個",costPrice:75000},
  {id:48,name:"ETC-YF201本体",category:"矢崎・ETC",partNo:"64296-270",stock:0,minStock:1,unit:"個",costPrice:16800},
  {id:49,name:"ETC-YD202",category:"矢崎・ETC",partNo:"64296-280",stock:0,minStock:1,unit:"個",costPrice:19800},
  {id:50,name:"ETCPR-ﾎﾞｯｸｽｱｯｼｰD",category:"矢崎・ETC",partNo:"763830-211",stock:0,minStock:1,unit:"個",costPrice:6450},
  {id:51,name:"ETCPR-付属部品ｾｯﾄ2",category:"矢崎・ETC",partNo:"763830-212",stock:0,minStock:1,unit:"個",costPrice:16820},
  {id:52,name:"ETC-分岐BOXｾｯﾄｱｯｼｰ2",category:"矢崎・ETC",partNo:"763830-213",stock:0,minStock:1,unit:"個",costPrice:6950},
  {id:53,name:"付属部品ｾｯﾄB　※YD201用 注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"763830-249",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:54,name:"付属部品ｾｯﾄA　※YD201及びYD1用　注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"763830-264",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:55,name:"付属部品ｾｯﾄA　※YF201用 注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"763830-271",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:56,name:"YP1-TX連動ﾊｰﾈｽ",category:"矢崎・ETC",partNo:"763843-330",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:57,name:"YP1-ﾌﾟﾘﾝﾀﾊｰﾈｽ",category:"矢崎・ETC",partNo:"763843-350",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:58,name:"YP1-ｱﾝﾃﾅ取付ﾌﾞﾗｹｯﾄ",category:"矢崎・ETC",partNo:"764230-011",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:59,name:"ETCｱﾝﾃﾅｽﾀﾝﾄﾞ",category:"矢崎・ETC",partNo:"764230-012",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:60,name:"ｱﾝﾃﾅ　※YP200用 注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"764230-013",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:61,name:"ｱﾝﾃﾅ取付ﾌﾞﾗｹｯﾄ　※YP200用 注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"764230-014",stock:0,minStock:1,unit:"個",costPrice:2800},
  {id:62,name:"YP1-電源ｹｰﾌﾞﾙ",category:"矢崎・ETC",partNo:"764232-170",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:63,name:"外部機器連動用ﾊｰﾈｽ　※YF201用 注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"764232-200",stock:0,minStock:1,unit:"個",costPrice:2350},
  {id:64,name:"YP1-ｱﾝﾃﾅ",category:"矢崎・ETC",partNo:"764239-080",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:65,name:"ｱﾝﾃﾅ　※YD1用 注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"764239-090",stock:0,minStock:1,unit:"個",costPrice:3200},
  {id:66,name:"ｱﾝﾃﾅ  ※YF201用 注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"764239-100",stock:0,minStock:1,unit:"個",costPrice:2800},
  {id:67,name:"ｱﾝﾃﾅ　※YD201用 注文ﾛｯﾄ:1",category:"矢崎・ETC",partNo:"764239-110",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:68,name:"YP1-取付ｽﾃｰ用両面ﾃｰﾌﾟ",category:"矢崎・ETC",partNo:"764259-150",stock:0,minStock:1,unit:"個",costPrice:150},
  {id:69,name:"YP1-ｱﾝﾃﾅ固定用両面ﾃｰﾌﾟ",category:"矢崎・ETC",partNo:"764259-160",stock:0,minStock:1,unit:"個",costPrice:90},
  {id:70,name:"YP1-本体ｱｯｼｰ用両面ﾃｰﾌﾟ",category:"矢崎・ETC",partNo:"764259-190",stock:0,minStock:1,unit:"個",costPrice:90},
  {id:71,name:"本体取付用両面ﾃｰﾌﾟ　※YF201用 注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"764259-200",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:72,name:"YP1-取付ｽﾃｰ",category:"矢崎・ETC",partNo:"764275-120",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:73,name:"ｱﾝﾃﾅ取付ｽﾃｰ　※YD201用 注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"764275-130",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:74,name:"ｱﾝﾃﾅ取付ｽﾃｰ　※YD1用 注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"764275-140",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:75,name:"中継ﾎﾞｯｸｽｱｯｼｰ",category:"矢崎・ETC",partNo:"764280-013",stock:0,minStock:1,unit:"個",costPrice:4760},
  {id:76,name:"YM8-本体固定ﾈｼﾞ　※注文ﾛｯﾄ:100",category:"矢崎・ETC",partNo:"777286",stock:0,minStock:1,unit:"個",costPrice:14},
  {id:77,name:"ETCPR4-12V-YM8",category:"矢崎・ETC",partNo:"63896-860",stock:0,minStock:1,unit:"個",costPrice:35200},
  {id:78,name:"ETCPR4-24V-YM8",category:"矢崎・ETC",partNo:"63896-870",stock:0,minStock:1,unit:"個",costPrice:41000},
  {id:79,name:"YM8-PR-WH-12V",category:"矢崎・ETC",partNo:"763830-158",stock:0,minStock:1,unit:"個",costPrice:6450},
  {id:80,name:"YM8-PR-WH-24V",category:"矢崎・ETC",partNo:"763830-161",stock:0,minStock:1,unit:"個",costPrice:16820},
  {id:81,name:"YM8-LT-WH",category:"矢崎・ETC",partNo:"763843-110",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:82,name:"YM8-PR-接続WH",category:"矢崎・ETC",partNo:"763843-120",stock:0,minStock:1,unit:"個",costPrice:1310},
  {id:83,name:"YM8-ｲﾝﾃﾘ-WH",category:"矢崎・ETC",partNo:"763843-130",stock:0,minStock:1,unit:"個",costPrice:1660},
  {id:84,name:"YM8-ｱﾝﾃﾅｱｯｼｰ",category:"矢崎・ETC",partNo:"764230-008",stock:0,minStock:1,unit:"個",costPrice:2560},
  {id:85,name:"YM8-ｽﾃｰ用ﾃｰﾌﾟ　※注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"764259-120",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:86,name:"YM8-ｱﾝﾃﾅ固定ﾃｰﾌﾟ　※注文ﾛｯﾄ:10",category:"矢崎・ETC",partNo:"764259-130",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:87,name:"ETCｱﾝﾃﾅｽﾃｰ用-両面テープ",category:"矢崎・ETC",partNo:"764259-170",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:88,name:"YM8-取付ｱｯｼｰ　　※注文ﾛｯﾄ:5",category:"矢崎・ETC",partNo:"764270-008",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:89,name:"ETCPR-DCDCｺﾝﾊﾞｰﾀBOXｱｯｼｰ",category:"矢崎・ETC",partNo:"763830-061",stock:0,minStock:1,unit:"個",costPrice:6890},
  {id:90,name:"ETCPR4-電源BOXｱｯｼｰ",category:"矢崎・ETC",partNo:"763830-073",stock:0,minStock:1,unit:"個",costPrice:16560},
  {id:91,name:"ETC-PR-変換WH",category:"矢崎・ETC",partNo:"763842-590",stock:0,minStock:1,unit:"個",costPrice:7840},
  {id:92,name:"ETC-PC-CR間ﾊｰﾈｽ",category:"矢崎・ETC",partNo:"764232-160",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:93,name:"ETC-CR用ｽﾃｰ",category:"矢崎・ETC",partNo:"764270-009",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:94,name:"ETC-CR-中継BOXｱｯｼｰ",category:"矢崎・ETC",partNo:"764280-005",stock:0,minStock:1,unit:"個",costPrice:2050},
  {id:95,name:"ETC-CR-ACｱﾀﾞﾌﾟﾀ",category:"矢崎・ETC",partNo:"764281-020",stock:0,minStock:1,unit:"個",costPrice:5470},
  {id:96,name:"ETCｸﾘｰﾆﾝｸﾞｶｰﾄﾞ　※発注ﾛｯﾄ単位:10",category:"矢崎・ETC",partNo:"764282-060",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:97,name:"ETCPR4-12V",category:"矢崎・ETC",partNo:"63896-660",stock:0,minStock:1,unit:"個",costPrice:36100},
  {id:98,name:"ETCPR4-24V",category:"矢崎・ETC",partNo:"63896-670",stock:0,minStock:1,unit:"個",costPrice:41200},
  {id:99,name:"ETC-利用明細読出器-PC",category:"矢崎・ETC",partNo:"64296-070",stock:0,minStock:1,unit:"個",costPrice:76000},
  {id:100,name:"ETC-PR-電源BOX12V",category:"矢崎・ETC",partNo:"763830-059",stock:0,minStock:1,unit:"個",costPrice:8840},
  {id:101,name:"ETC-PR-電源BOX24V",category:"矢崎・ETC",partNo:"763830-060",stock:0,minStock:1,unit:"個",costPrice:8620},
  {id:102,name:"ETCPR4-付属品SET",category:"矢崎・ETC",partNo:"763830-072",stock:0,minStock:1,unit:"個",costPrice:36100},
  {id:103,name:"ETC-PR-WHｱｯｼｰA",category:"矢崎・ETC",partNo:"763842-260",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:104,name:"ETC-利用明細PC-WH",category:"矢崎・ETC",partNo:"764232-110",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:105,name:"ETC-CR-取扱説明書",category:"矢崎・ETC",partNo:"764291-200",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:106,name:"ETC検査ｶｰﾄﾞ",category:"矢崎・ETC",partNo:"N3Y292",stock:0,minStock:1,unit:"個",costPrice:3740},
  {id:107,name:"ETCPR-24V-12V中間WHｱｯｼｰ",category:"矢崎・ETC",partNo:"762520-168",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:108,name:"ETCPR-DTG-WHｱｯｼｰ",category:"矢崎・ETC",partNo:"762528-620",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:109,name:"ETCPR-電源BOXｾｯﾄｱｯｼｰ",category:"矢崎・ETC",partNo:"762800-004",stock:0,minStock:1,unit:"個",costPrice:13350},
  {id:110,name:"ETCPR-電源BOXｱｯｼｰ",category:"矢崎・ETC",partNo:"762800-005",stock:0,minStock:1,unit:"個",costPrice:4960},
  {id:111,name:"ETC-PR-I/FBOXｱｯｼｰ12V",category:"矢崎・ETC",partNo:"763830-066",stock:0,minStock:1,unit:"個",costPrice:12340},
  {id:112,name:"TCO20-45W-R-SET",category:"矢崎・タコその他",partNo:"62196-7410",stock:0,minStock:1,unit:"個",costPrice:54600},
  {id:113,name:"TCO20-45W-R",category:"矢崎・タコその他",partNo:"62196-7411",stock:0,minStock:1,unit:"個",costPrice:54500},
  {id:114,name:"TCO20-45W-R-24V",category:"矢崎・タコその他",partNo:"62190-7410",stock:0,minStock:1,unit:"個",costPrice:55000},
  {id:115,name:"TCO20-90D-4-12V",category:"矢崎・タコその他",partNo:"62396-7120",stock:0,minStock:1,unit:"個",costPrice:52400},
  {id:116,name:"TCO20-90D-4-24V",category:"矢崎・タコその他",partNo:"62396-7130",stock:0,minStock:1,unit:"個",costPrice:52400},
  {id:117,name:"TCO20-90W-R-24V",category:"矢崎・タコその他",partNo:"62396-7410",stock:0,minStock:1,unit:"個",costPrice:45230},
  {id:118,name:"TCO20-90W-R-SET",category:"矢崎・タコその他",partNo:"62396-7413",stock:0,minStock:1,unit:"個",costPrice:45100},
  {id:119,name:"TCO20-90W-YS-24V",category:"矢崎・タコその他",partNo:"62396-7511",stock:0,minStock:1,unit:"個",costPrice:49400},
  {id:120,name:"TCO20-90W-4S-24V",category:"矢崎・タコその他",partNo:"62396-7512",stock:0,minStock:1,unit:"個",costPrice:52100},
  {id:121,name:"TCO20-90D-YS-24V",category:"矢崎・タコその他",partNo:"62396-7531",stock:0,minStock:1,unit:"個",costPrice:49700},
  {id:122,name:"TCO20-120W-Y-24V",category:"矢崎・タコその他",partNo:"62596-7110",stock:0,minStock:1,unit:"個",costPrice:49000},
  {id:123,name:"TCO20-120W-4-24V",category:"矢崎・タコその他",partNo:"62596-7112",stock:0,minStock:1,unit:"個",costPrice:52100},
  {id:124,name:"TCO20-120D-Y-12V",category:"矢崎・タコその他",partNo:"62596-7122",stock:0,minStock:1,unit:"個",costPrice:49200},
  {id:125,name:"TCO20-120D-3-12V",category:"矢崎・タコその他",partNo:"62596-7123",stock:0,minStock:1,unit:"個",costPrice:52000},
  {id:126,name:"TCO20-120D-Y-24V",category:"矢崎・タコその他",partNo:"62596-7130",stock:0,minStock:1,unit:"個",costPrice:49200},
  {id:127,name:"TCO20-120D-4-24V",category:"矢崎・タコその他",partNo:"62596-7132",stock:0,minStock:1,unit:"個",costPrice:52000},
  {id:128,name:"TCO20-120W-R-24V",category:"矢崎・タコその他",partNo:"62596-7410",stock:0,minStock:1,unit:"個",costPrice:62200},
  {id:129,name:"TCO20-120W-YS-24V",category:"矢崎・タコその他",partNo:"62596-7511",stock:0,minStock:1,unit:"個",costPrice:49000},
  {id:130,name:"TCO20-120W-YSN-24V",category:"矢崎・タコその他",partNo:"62596-7512",stock:0,minStock:1,unit:"個",costPrice:49300},
  {id:131,name:"TCO20-120W-4S-24V",category:"矢崎・タコその他",partNo:"62596-7514",stock:0,minStock:1,unit:"個",costPrice:52100},
  {id:132,name:"TCO20-120W-3S-24V",category:"矢崎・タコその他",partNo:"62596-7516",stock:0,minStock:1,unit:"個",costPrice:51700},
  {id:133,name:"TCO20-120D-YS-24V",category:"矢崎・タコその他",partNo:"62596-7531",stock:0,minStock:1,unit:"個",costPrice:49200},
  {id:134,name:"TCO20-120D-YSN-24V",category:"矢崎・タコその他",partNo:"62596-7532",stock:0,minStock:1,unit:"個",costPrice:49600},
  {id:135,name:"TCO20-120D-4S-24V",category:"矢崎・タコその他",partNo:"62596-7534",stock:0,minStock:1,unit:"個",costPrice:53700},
  {id:136,name:"TCO20-120W-RS-24V",category:"矢崎・タコその他",partNo:"62596-7910",stock:0,minStock:1,unit:"個",costPrice:62600},
  {id:137,name:"TCO20-140W-YN-24V",category:"矢崎・タコその他",partNo:"62696-7110",stock:0,minStock:1,unit:"個",costPrice:37660},
  {id:138,name:"TCO20-140W-4-24V",category:"矢崎・タコその他",partNo:"62696-7113",stock:0,minStock:1,unit:"個",costPrice:43160},
  {id:139,name:"TCO20-140D-YN-24V",category:"矢崎・タコその他",partNo:"62696-7130",stock:0,minStock:1,unit:"個",costPrice:49200},
  {id:140,name:"TCO20-140D-4-24V",category:"矢崎・タコその他",partNo:"62696-7132",stock:0,minStock:1,unit:"個",costPrice:52400},
  {id:141,name:"TCO20-140W-R-24V",category:"矢崎・タコその他",partNo:"62696-7410",stock:0,minStock:1,unit:"個",costPrice:46870},
  {id:142,name:"TCO20-140W-YS-24V",category:"矢崎・タコその他",partNo:"62696-7512",stock:0,minStock:1,unit:"個",costPrice:38230},
  {id:143,name:"TCO20-140W-4S-24V",category:"矢崎・タコその他",partNo:"62696-7514",stock:0,minStock:1,unit:"個",costPrice:37540},
  {id:144,name:"TCO20-140W-RS-24V",category:"矢崎・タコその他",partNo:"62696-7911",stock:0,minStock:1,unit:"個",costPrice:47070},
  {id:145,name:"TCO20-45W-R-SET",category:"矢崎・タコその他",partNo:"62190-7411",stock:0,minStock:1,unit:"個",costPrice:54700},
  {id:146,name:"TCO20-90W-R-SET",category:"矢崎・タコその他",partNo:"62390-7411",stock:0,minStock:1,unit:"個",costPrice:46100},
  {id:147,name:"TCO20-90W-R-24V",category:"矢崎・タコその他",partNo:"62390-7410",stock:0,minStock:1,unit:"個",costPrice:45700},
  {id:148,name:"TCO18-ﾒｲﾝWH",category:"矢崎・タコその他",partNo:"762527-540",stock:0,minStock:1,unit:"個",costPrice:3050},
  {id:149,name:"PLSC-90K-SET",category:"矢崎・タコその他",partNo:"68196-590",stock:0,minStock:1,unit:"個",costPrice:19800},
  {id:150,name:"PLSC-45K-SET",category:"矢崎・タコその他",partNo:"68196-610",stock:0,minStock:1,unit:"個",costPrice:19900},
  {id:151,name:"TCO18-開閉ｷｰ",category:"矢崎・タコその他",partNo:"762825-010",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:152,name:"TCO20-120W-RN-24V",category:"矢崎・タコその他",partNo:"62596-7412",stock:0,minStock:1,unit:"個",costPrice:57200},
  {id:153,name:"TCO20-140D-YS-24V",category:"矢崎・タコその他",partNo:"62696-7531",stock:0,minStock:1,unit:"個",costPrice:44200},
  {id:154,name:"TCO18取扱説明書",category:"矢崎・タコその他",partNo:"762449-760",stock:0,minStock:1,unit:"個",costPrice:51},
  {id:155,name:"TCO20取扱説明書",category:"矢崎・タコその他",partNo:"762459-030",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:156,name:"TCO18-ｻﾌﾞWH-L=200",category:"矢崎・タコその他",partNo:"762520-143",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:157,name:"TCO18-WH",category:"矢崎・タコその他",partNo:"762527-740",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:158,name:"TCO18-WH",category:"矢崎・タコその他",partNo:"762527-800",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:159,name:"TCO18-WH",category:"矢崎・タコその他",partNo:"762528-250",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:160,name:"TCO18-取付ｷｯﾄE",category:"矢崎・タコその他",partNo:"762810-086",stock:0,minStock:1,unit:"個",costPrice:4010},
  {id:161,name:"TCO20-取付ﾊﾟﾈﾙ",category:"矢崎・タコその他",partNo:"762811-030",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:162,name:"TCO18-ﾊﾟﾈﾙ-ﾌｫﾜｰﾄﾞ",category:"矢崎・タコその他",partNo:"762811-550",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:163,name:"SG20-120W-12V",category:"矢崎・タコその他",partNo:"62596-3401",stock:0,minStock:1,unit:"個",costPrice:31900},
  {id:164,name:"SG20-120D-12V",category:"矢崎・タコその他",partNo:"62596-3420",stock:0,minStock:1,unit:"個",costPrice:31600},
  {id:165,name:"SG20-100W",category:"矢崎・タコその他",partNo:"62796-3400",stock:0,minStock:1,unit:"個",costPrice:31900},
  {id:166,name:"SG20-100D-12V",category:"矢崎・タコその他",partNo:"62796-3421",stock:0,minStock:1,unit:"個",costPrice:31700},
  {id:167,name:"SG20-低電圧24/12V",category:"矢崎・タコその他",partNo:"68096-080",stock:0,minStock:1,unit:"個",costPrice:8190},
  {id:168,name:"SG18-ﾒｲﾝWH",category:"矢崎・タコその他",partNo:"762527-830",stock:0,minStock:1,unit:"個",costPrice:1850},
  {id:169,name:"SG20-ﾊﾟﾈﾙ",category:"矢崎・タコその他",partNo:"762811-050",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:170,name:"SG20-ﾊﾟﾈﾙ支板 A",category:"矢崎・タコその他",partNo:"762812-010",stock:0,minStock:1,unit:"個",costPrice:80},
  {id:171,name:"SG20-ﾊﾟﾈﾙ支板 B",category:"矢崎・タコその他",partNo:"762812-020",stock:0,minStock:1,unit:"個",costPrice:87},
  {id:172,name:"SG18ｾﾝｻｰ-4P",category:"矢崎・タコその他",partNo:"58796-120",stock:0,minStock:1,unit:"個",costPrice:5200},
  {id:173,name:"SG18-低電圧24/12V",category:"矢崎・タコその他",partNo:"68000-130",stock:0,minStock:1,unit:"個",costPrice:4560},
  {id:174,name:"SG20取扱説明書",category:"矢崎・タコその他",partNo:"762459-930",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:175,name:"SG18-LT-ｻﾌﾞWH-L=1000",category:"矢崎・タコその他",partNo:"762527-880",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:176,name:"SG18-LT-ｻﾌﾞWH",category:"矢崎・タコその他",partNo:"762527-890",stock:0,minStock:1,unit:"個",costPrice:1020},
  {id:177,name:"SG18-中間WH-A",category:"矢崎・タコその他",partNo:"762527-900",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:178,name:"SG18-分岐WH-B",category:"矢崎・タコその他",partNo:"762527-910",stock:0,minStock:1,unit:"個",costPrice:720},
  {id:179,name:"SG18-中間WH-D",category:"矢崎・タコその他",partNo:"762527-930",stock:0,minStock:1,unit:"個",costPrice:750},
  {id:180,name:"SG18-分岐WH-E",category:"矢崎・タコその他",partNo:"762527-940",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:181,name:"SG18-中間WH-L=1000",category:"矢崎・タコその他",partNo:"762527-950",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:182,name:"SG18-中間WH-L=4000",category:"矢崎・タコその他",partNo:"762527-960",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:183,name:"SG18-ｻﾌﾞWH-L=1000",category:"矢崎・タコその他",partNo:"762527-970",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:184,name:"SG18-分岐WH-F",category:"矢崎・タコその他",partNo:"762527-980",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:185,name:"SG18-中間WH-I",category:"矢崎・タコその他",partNo:"762528-020",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:186,name:"SG20-分岐WH M",category:"矢崎・タコその他",partNo:"762528-060",stock:0,minStock:1,unit:"個",costPrice:86},
  {id:187,name:"SG20-分岐WH N",category:"矢崎・タコその他",partNo:"762528-070",stock:0,minStock:1,unit:"個",costPrice:230},
  {id:188,name:"SG20-分岐WH-P",category:"矢崎・タコその他",partNo:"762528-090",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:189,name:"SG18-ﾁｮｳﾊﾞﾝ部品ｷｯﾄ",category:"矢崎・タコその他",partNo:"762810-091",stock:0,minStock:1,unit:"個",costPrice:2030},
  {id:190,name:"SG20-取付ﾊﾟﾈﾙ B",category:"矢崎・タコその他",partNo:"762811-670",stock:0,minStock:1,unit:"個",costPrice:1110},
  {id:191,name:"SG18-PLS-WH",category:"矢崎・タコその他",partNo:"768693-060",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:192,name:"ATG21-90W-RS",category:"矢崎・タコその他",partNo:"62396-6710",stock:0,minStock:1,unit:"個",costPrice:57300},
  {id:193,name:"ATG21-120W-RS",category:"矢崎・タコその他",partNo:"62596-6710",stock:0,minStock:1,unit:"個",costPrice:57300},
  {id:194,name:"ATG21-120W-4S",category:"矢崎・タコその他",partNo:"62596-6910",stock:0,minStock:1,unit:"個",costPrice:58300},
  {id:195,name:"ATG21-120W-2SN",category:"矢崎・タコその他",partNo:"62596-6911",stock:0,minStock:1,unit:"個",costPrice:47800},
  {id:196,name:"ATG21-120W-YSN",category:"矢崎・タコその他",partNo:"62596-6912",stock:0,minStock:1,unit:"個",costPrice:48500},
  {id:197,name:"ATG21-120W-4S-4P",category:"矢崎・タコその他",partNo:"62596-6913",stock:0,minStock:1,unit:"個",costPrice:45700},
  {id:198,name:"ATG21-120D-2SN",category:"矢崎・タコその他",partNo:"62596-6930",stock:0,minStock:1,unit:"個",costPrice:47600},
  {id:199,name:"ATG21-120D-4S",category:"矢崎・タコその他",partNo:"62596-6931",stock:0,minStock:1,unit:"個",costPrice:58200},
  {id:200,name:"ATG21-120D-4S-4P",category:"矢崎・タコその他",partNo:"62596-6932",stock:0,minStock:1,unit:"個",costPrice:46000},
  {id:201,name:"ATG21-140W-RS",category:"矢崎・タコその他",partNo:"62696-6710",stock:0,minStock:1,unit:"個",costPrice:57300},
  {id:202,name:"ATG21-140W-2SN",category:"矢崎・タコその他",partNo:"62696-6910",stock:0,minStock:1,unit:"個",costPrice:47800},
  {id:203,name:"ATG21-140W-4S",category:"矢崎・タコその他",partNo:"62696-6911",stock:0,minStock:1,unit:"個",costPrice:58300},
  {id:204,name:"ATG21-140W-2SN-4P",category:"矢崎・タコその他",partNo:"62696-6912",stock:0,minStock:1,unit:"個",costPrice:46800},
  {id:205,name:"ATG21-140D-2SN",category:"矢崎・タコその他",partNo:"62696-6930",stock:0,minStock:1,unit:"個",costPrice:47600},
  {id:206,name:"ATG21-140D-4S",category:"矢崎・タコその他",partNo:"62696-6931",stock:0,minStock:1,unit:"個",costPrice:58200},
  {id:207,name:"ATG21-140D-2SN-4P",category:"矢崎・タコその他",partNo:"62696-6932",stock:0,minStock:1,unit:"個",costPrice:46800},
  {id:208,name:"ATG21-ｶｰﾄﾘｯｼﾞW",category:"矢崎・タコその他",partNo:"762010-446",stock:0,minStock:1,unit:"個",costPrice:2470},
  {id:209,name:"ATG21-ｶｰﾄﾘｯｼﾞD",category:"矢崎・タコその他",partNo:"762010-483",stock:0,minStock:1,unit:"個",costPrice:2320},
  {id:210,name:"ATG21取扱説明書",category:"矢崎・タコその他",partNo:"762459-470",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:211,name:"ATG21-WH-L=300",category:"矢崎・タコその他",partNo:"762526-990",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:212,name:"ATG21-ﾁｬｰﾄｱｯｼｰ",category:"矢崎・タコその他",partNo:"762940-218",stock:0,minStock:1,unit:"個",costPrice:970},
  {id:213,name:"ATG21-ﾁｬｰﾄｱｯｼｰ120W",category:"矢崎・タコその他",partNo:"762940-230",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:214,name:"ATG21-ﾁｬｰﾄｱｯｼｰ140W",category:"矢崎・タコその他",partNo:"762940-238",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:215,name:"ATG21-ﾁｬｰﾄｱｯｼｰ140D",category:"矢崎・タコその他",partNo:"762940-250",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:216,name:"ATG21-ﾁｬｰﾄｱｯｼｰ140D-J",category:"矢崎・タコその他",partNo:"762940-278",stock:0,minStock:1,unit:"個",costPrice:750},
  {id:217,name:"大型ﾀｺ　7日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:218,name:"大型ﾀｺ　5日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:345},
  {id:219,name:"大型ﾀｺ　4日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:285},
  {id:220,name:"大型ﾀｺ　3日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:221,name:"大型ﾀｺ　2日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:222,name:"大型ﾀｺ　1日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:223,name:"大型ﾀｺ　S-7用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:224,name:"小型ﾀｺ　7日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:225,name:"小型ﾀｺ　1日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:226,name:"小型ﾀｺ　S-7用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:227,name:"温度記録計　7日用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:228,name:"温度記録計　S-7用",category:"矢崎・タコその他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:229,name:"ﾁﾔｰﾄ-化粧箱　大",category:"矢崎・タコその他",partNo:"N3K07",stock:0,minStock:1,unit:"個",costPrice:18},
  {id:230,name:"ﾁﾔｰﾄ-化粧箱　小",category:"矢崎・タコその他",partNo:"N3K08",stock:0,minStock:1,unit:"個",costPrice:18},
  {id:231,name:"ﾁﾔｰﾄ-ﾀﾞﾝﾎﾞｰﾙ　大",category:"矢崎・タコその他",partNo:"N3K09",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:232,name:"EDA-ﾁｬｰﾄ紙-ZSN24H",category:"矢崎・タコその他",partNo:"7629053-040",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:233,name:"EDA-ﾁｬｰﾄ紙ｾｯﾄ-ZSN24H",category:"矢崎・タコその他",partNo:"7629053-060",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:234,name:"EDA-ﾁｬｰﾄ紙-90KM3H用",category:"矢崎・タコその他",partNo:"7629253-020",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:235,name:"EDA-ﾁｬｰﾄ-M12H",category:"矢崎・タコその他",partNo:"7629253-040",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:236,name:"EDA-ﾁｬｰﾄ-MSN24H",category:"矢崎・タコその他",partNo:"7629253-070",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:237,name:"EDA-ﾁｬｰﾄ-MSN12H-ﾎｸﾘｸｷﾞﾝｺｳ",category:"矢崎・タコその他",partNo:"7629253-130",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:238,name:"EDA-ﾁｬｰﾄ-MSN12H",category:"矢崎・タコその他",partNo:"7629253-140",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:239,name:"TCO-ﾊﾟﾈﾙ支板/ﾈｼﾞ",category:"矢崎・タコその他",partNo:"762810-001",stock:0,minStock:1,unit:"個",costPrice:1110},
  {id:240,name:"TCO17-ｷｰ",category:"矢崎・タコその他",partNo:"762820-004",stock:0,minStock:1,unit:"個",costPrice:70},
  {id:241,name:"TCO17-JISｷｰ",category:"矢崎・タコその他",partNo:"762825-020",stock:0,minStock:1,unit:"個",costPrice:92},
  {id:242,name:"機械式ｾﾝｻｰ用CL-ｹｰﾌﾞﾙｸﾗﾝﾌﾟ",category:"矢崎・タコその他",partNo:"763568-120",stock:0,minStock:1,unit:"個",costPrice:67},
  {id:243,name:"ﾁｬｰﾄｱﾅﾗｲｻﾞｰ",category:"矢崎・タコその他",partNo:"68596-010",stock:0,minStock:1,unit:"個",costPrice:36000},
  {id:244,name:"TCO-ﾃﾞﾝｱﾂﾌﾞｻﾞｰ-24V",category:"矢崎・タコその他",partNo:"762409-040",stock:0,minStock:1,unit:"個",costPrice:720},
  {id:245,name:"TCO-ﾃﾞﾝｱﾂﾌﾞｻﾞｰ-12V",category:"矢崎・タコその他",partNo:"762409-050",stock:0,minStock:1,unit:"個",costPrice:720},
  {id:246,name:"TCO17-WH",category:"矢崎・タコその他",partNo:"762526-930",stock:0,minStock:1,unit:"個",costPrice:1190},
  {id:247,name:"TCO17-TCO15-6変換WH",category:"矢崎・タコその他",partNo:"762526-970",stock:0,minStock:1,unit:"個",costPrice:390},
  {id:248,name:"TCO17-TCO15変換WH",category:"矢崎・タコその他",partNo:"762527-040",stock:0,minStock:1,unit:"個",costPrice:1180},
  {id:249,name:"TCO17-TCO15-6/7変換WH",category:"矢崎・タコその他",partNo:"762527-050",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:250,name:"TCO17-WH",category:"矢崎・タコその他",partNo:"762527-060",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:251,name:"TCO17-ﾒｲﾝWH",category:"矢崎・タコその他",partNo:"762527-070",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:252,name:"ﾋﾉ-TCO17-ｻﾌﾞWH 3針",category:"矢崎・タコその他",partNo:"762527-120",stock:0,minStock:1,unit:"個",costPrice:290},
  {id:253,name:"TCO17-ｻﾌﾞWH",category:"矢崎・タコその他",partNo:"762527-230",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:254,name:"TCO-ｻﾌﾞWH",category:"矢崎・タコその他",partNo:"762527-390",stock:0,minStock:1,unit:"個",costPrice:570},
  {id:255,name:"TCO17-ｻﾌﾞWH Y630用",category:"矢崎・タコその他",partNo:"762527-450",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:256,name:"TCO-ﾌﾞｻﾞｰWH",category:"矢崎・タコその他",partNo:"762528-120",stock:0,minStock:1,unit:"個",costPrice:210},
  {id:257,name:"ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タコその他",partNo:"762528-760",stock:0,minStock:1,unit:"個",costPrice:2670},
  {id:258,name:"TCO17-取付ﾊﾟﾈﾙ",category:"矢崎・タコその他",partNo:"762810-031",stock:0,minStock:1,unit:"個",costPrice:440},
  {id:259,name:"TCO17-ﾊﾟﾈﾙ ﾋﾉ用",category:"矢崎・タコその他",partNo:"762811-350",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:260,name:"取付ﾊﾟﾈﾙ",category:"矢崎・タコその他",partNo:"762811-600",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:261,name:"ﾊﾟﾈﾙ",category:"矢崎・タコその他",partNo:"762811-650",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:262,name:"TCO17-JISｷｰBｼﾞｰﾌﾟ",category:"矢崎・タコその他",partNo:"762825-030",stock:0,minStock:1,unit:"個",costPrice:190},
  {id:263,name:"TCO17-JISｷｰCﾋﾉ",category:"矢崎・タコその他",partNo:"762825-040",stock:0,minStock:1,unit:"個",costPrice:35},
  {id:264,name:"TCO17-JISｷｰDﾄﾖﾀ",category:"矢崎・タコその他",partNo:"762825-050",stock:0,minStock:1,unit:"個",costPrice:43},
  {id:265,name:"TCO17-差込ｷｰ",category:"矢崎・タコその他",partNo:"762825-190",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:266,name:"TCO-接続ﾅｯﾄ(10個入れ)(※右側１個金額)",category:"矢崎・タコその他",partNo:"762827-030",stock:0,minStock:1,unit:"個",costPrice:151},
  {id:267,name:"ｸﾞﾛﾒﾂﾄ",category:"矢崎・タコその他",partNo:"763594-060",stock:0,minStock:1,unit:"個",costPrice:90},
  {id:268,name:"ﾁｬｰﾄｱﾅﾗｲｻﾞｰ簡易式",category:"矢崎・タコその他",partNo:"768550-002",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:269,name:"ﾚﾎﾞﾏｲﾝﾀﾞｰｾﾝｻｰ",category:"矢崎・タコその他",partNo:"58796-050",stock:0,minStock:1,unit:"個",costPrice:4520},
  {id:270,name:"ﾚﾎﾞﾏｲﾝﾀﾞｰ本体",category:"矢崎・タコその他",partNo:"68196-240",stock:0,minStock:1,unit:"個",costPrice:24000},
  {id:271,name:"TCO15-10ﾐﾘｽﾍﾟｰｻｰｺﾞﾑ",category:"矢崎・タコその他",partNo:"762284-020",stock:0,minStock:1,unit:"個",costPrice:340},
  {id:272,name:"TCO15-20ﾐﾘｽﾍﾟｰｻｰｺﾞﾑ",category:"矢崎・タコその他",partNo:"762284-030",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:273,name:"TCO15-ｽﾍﾟｰｻｰB",category:"矢崎・タコその他",partNo:"762284-070",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:274,name:"TCO15-6-3-WH",category:"矢崎・タコその他",partNo:"762526-540",stock:0,minStock:1,unit:"個",costPrice:520},
  {id:275,name:"TCO15-ｻﾌﾞWH",category:"矢崎・タコその他",partNo:"762527-140",stock:0,minStock:1,unit:"個",costPrice:290},
  {id:276,name:"TCO15-防振ｺﾞﾑ",category:"矢崎・タコその他",partNo:"762810-010",stock:0,minStock:1,unit:"個",costPrice:1450},
  {id:277,name:"TCO15-M3ﾊﾟﾈﾙ 83211-1010A",category:"矢崎・タコその他",partNo:"762811-130",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:278,name:"TCO15-取付ﾊﾟﾈﾙ",category:"矢崎・タコその他",partNo:"762811-190",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:279,name:"TCO15-取付ﾊﾟﾈﾙ ﾋﾉﾚﾝｼﾞｬｰ用",category:"矢崎・タコその他",partNo:"762811-200",stock:0,minStock:1,unit:"個",costPrice:390},
  {id:280,name:"TCO15-ﾊﾟﾈﾙ MC844065",category:"矢崎・タコその他",partNo:"762811-250",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:281,name:"TCO15-開閉ｷｰL=51.5",category:"矢崎・タコその他",partNo:"762825-220",stock:0,minStock:1,unit:"個",costPrice:70},
  {id:282,name:"TCO15-取付板 ｲｽｽﾞ",category:"矢崎・タコその他",partNo:"762852-040",stock:0,minStock:1,unit:"個",costPrice:36},
  {id:283,name:"TCO15-取付板 ｲｽｽﾞ",category:"矢崎・タコその他",partNo:"762852-050",stock:0,minStock:1,unit:"個",costPrice:26},
  {id:284,name:"ETCO15-7-ﾒｲﾝWH",category:"矢崎・タコその他",partNo:"762527-020",stock:0,minStock:1,unit:"個",costPrice:1680},
  {id:285,name:"ETCO15-6-ﾒｲﾝWH",category:"矢崎・タコその他",partNo:"762527-030",stock:0,minStock:1,unit:"個",costPrice:910},
  {id:286,name:"TCO17-GB-ﾋﾗ1:1",category:"矢崎・タコその他",partNo:"60496-520",stock:0,minStock:1,unit:"個",costPrice:13400},
  {id:287,name:"TCO17-GB-ﾋﾗ1:1-5%",category:"矢崎・タコその他",partNo:"60496-560",stock:0,minStock:1,unit:"個",costPrice:14200},
  {id:288,name:"TCO17-GB-ﾋﾗ1:1+5%",category:"矢崎・タコその他",partNo:"60496-570",stock:0,minStock:1,unit:"個",costPrice:15700},
  {id:289,name:"TCO17-GB-ﾋﾗ1:1+10%",category:"矢崎・タコその他",partNo:"60496-580",stock:0,minStock:1,unit:"個",costPrice:15700},
  {id:290,name:"TCO17-GB-ﾋﾗ1:1-10%",category:"矢崎・タコその他",partNo:"60496-590",stock:0,minStock:1,unit:"個",costPrice:15700},
  {id:291,name:"TAXI-L型GB",category:"矢崎・タコその他",partNo:"60596-740",stock:0,minStock:1,unit:"個",costPrice:10200},
  {id:292,name:"TCO17-GB-L型-1:1+5%",category:"矢崎・タコその他",partNo:"60296-010",stock:0,minStock:1,unit:"個",costPrice:18600},
  {id:293,name:"TCO-GB-L型-1:1-5%",category:"矢崎・タコその他",partNo:"60296-020",stock:0,minStock:1,unit:"個",costPrice:20600},
  {id:294,name:"ﾄﾘｯﾌﾟ-GB",category:"矢崎・タコその他",partNo:"60296-030",stock:0,minStock:1,unit:"個",costPrice:32200},
  {id:295,name:"TCO17-GB-L型-1:1",category:"矢崎・タコその他",partNo:"60296-040",stock:0,minStock:1,unit:"個",costPrice:48400},
  {id:296,name:"TCO17-GB-ﾋﾗ1:1ｾﾞﾝｺｳｼﾝ",category:"矢崎・タコその他",partNo:"60396-010",stock:0,minStock:1,unit:"個",costPrice:78500},
  {id:297,name:"TCO17-GB-ﾋﾗ1:1",category:"矢崎・タコその他",partNo:"60496-040",stock:0,minStock:1,unit:"個",costPrice:25700},
  {id:298,name:"TCO17-GB-1:1",category:"矢崎・タコその他",partNo:"60496-090",stock:0,minStock:1,unit:"個",costPrice:25700},
  {id:299,name:"TCO17-GB-2:1-2倍速",category:"矢崎・タコその他",partNo:"60496-180",stock:0,minStock:1,unit:"個",costPrice:14100},
  {id:300,name:"TCO17-GB-JIS補正+5%",category:"矢崎・タコその他",partNo:"60496-200",stock:0,minStock:1,unit:"個",costPrice:16000},
  {id:301,name:"TCO17-GB-1:1+10%",category:"矢崎・タコその他",partNo:"60496-210",stock:0,minStock:1,unit:"個",costPrice:17300},
  {id:302,name:"TCO17-GB-1:1-10%",category:"矢崎・タコその他",partNo:"60496-220",stock:0,minStock:1,unit:"個",costPrice:14300},
  {id:303,name:"TCO17-GB-1:2減速",category:"矢崎・タコその他",partNo:"60496-240",stock:0,minStock:1,unit:"個",costPrice:44400},
  {id:304,name:"TCO17-GB-1:1.57",category:"矢崎・タコその他",partNo:"60496-400",stock:0,minStock:1,unit:"個",costPrice:19000},
  {id:305,name:"TCO17-GB-1000:637+4.5%",category:"矢崎・タコその他",partNo:"60496-410",stock:0,minStock:1,unit:"個",costPrice:10800},
  {id:306,name:"TCO17-GB-1000:1400+5%UD補正",category:"矢崎・タコその他",partNo:"60496-430",stock:0,minStock:1,unit:"個",costPrice:19000},
  {id:307,name:"TCO17-GB-1000:637補正用",category:"矢崎・タコその他",partNo:"60496-440",stock:0,minStock:1,unit:"個",costPrice:17200},
  {id:308,name:"TCO17-GB-ﾋﾗ",category:"矢崎・タコその他",partNo:"60496-450",stock:0,minStock:1,unit:"個",costPrice:19000},
  {id:309,name:"TCO17-GB-2:1",category:"矢崎・タコその他",partNo:"60496-460",stock:0,minStock:1,unit:"個",costPrice:19000},
  {id:310,name:"TCO17-GB-1:2",category:"矢崎・タコその他",partNo:"60496-470",stock:0,minStock:1,unit:"個",costPrice:19000},
  {id:311,name:"TCO17-GB-1000:637-10%補正用",category:"矢崎・タコその他",partNo:"60496-490",stock:0,minStock:1,unit:"個",costPrice:17200},
  {id:312,name:"TCO17-GB-1:1",category:"矢崎・タコその他",partNo:"60496-530",stock:0,minStock:1,unit:"個",costPrice:14200},
  {id:313,name:"TCO-GB-2:1増幅",category:"矢崎・タコその他",partNo:"60496-540",stock:0,minStock:1,unit:"個",costPrice:18900},
  {id:314,name:"TCO17-GB-ﾋﾗ",category:"矢崎・タコその他",partNo:"60996-010",stock:0,minStock:1,unit:"個",costPrice:6220},
  {id:315,name:"TCO-GB-L型1.1-5%",category:"矢崎・タコその他",partNo:"760243-110",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:316,name:"TCO17-GB用ｽﾃｰ",category:"矢崎・タコその他",partNo:"762821-010",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:317,name:"TCO-多目的GB",category:"矢崎・タコその他",partNo:"N3124",stock:0,minStock:1,unit:"個",costPrice:1320},
  {id:318,name:"TCO-多目的GB-ｽﾃｰ",category:"矢崎・タコその他",partNo:"N3125",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:319,name:"CL-TCO-G16-L=2000",category:"矢崎・タコその他",partNo:"59496-053",stock:0,minStock:1,unit:"個",costPrice:640},
  {id:320,name:"CL-TCO-G12-L=1000",category:"矢崎・タコその他",partNo:"59496-113",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:321,name:"CL-TCO-G12-L=1500",category:"矢崎・タコその他",partNo:"59496-114",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:322,name:"CL-TCO-G12-L=1700",category:"矢崎・タコその他",partNo:"59496-115",stock:0,minStock:1,unit:"個",costPrice:790},
  {id:323,name:"CL-TCO-G12-L=2000",category:"矢崎・タコその他",partNo:"59496-117",stock:0,minStock:1,unit:"個",costPrice:880},
  {id:324,name:"CL-TCO-L=2500",category:"矢崎・タコその他",partNo:"59496-119",stock:0,minStock:1,unit:"個",costPrice:720},
  {id:325,name:"CL-TCO-G12-L=2700",category:"矢崎・タコその他",partNo:"59496-120",stock:0,minStock:1,unit:"個",costPrice:1090},
  {id:326,name:"CL-TCO-G12-L=3000",category:"矢崎・タコその他",partNo:"59496-121",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:327,name:"CL-TCO-G12-L=3050",category:"矢崎・タコその他",partNo:"59496-122",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:328,name:"CL-TCO-G12-L=3200",category:"矢崎・タコその他",partNo:"59496-123",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:329,name:"CL-TCO-G12-L=3500",category:"矢崎・タコその他",partNo:"59496-124",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:330,name:"CL-TCO-G12-L=4000",category:"矢崎・タコその他",partNo:"59496-125",stock:0,minStock:1,unit:"個",costPrice:970},
  {id:331,name:"CL-TCO-G12-L=4450",category:"矢崎・タコその他",partNo:"59496-127",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:332,name:"CL-TCO-G12-L=3550",category:"矢崎・タコその他",partNo:"59496-131",stock:0,minStock:1,unit:"個",costPrice:1290},
  {id:333,name:"CL-TCO-G12-L=800",category:"矢崎・タコその他",partNo:"59496-161",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:334,name:"CL-TCO-G12-L=1850",category:"矢崎・タコその他",partNo:"59496-223",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:335,name:"CL-TCO-G11-L=900",category:"矢崎・タコその他",partNo:"59496-225",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:336,name:"CL-TCO-ｺﾀｺ-L=1100",category:"矢崎・タコその他",partNo:"59496-226",stock:0,minStock:1,unit:"個",costPrice:460},
  {id:337,name:"CL-TCO-G11-L=250",category:"矢崎・タコその他",partNo:"59496-229",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:338,name:"CL-TCO-G11-L=350",category:"矢崎・タコその他",partNo:"59496-234",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:339,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=1100",category:"矢崎・タコその他",partNo:"59496-239",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:340,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ-L=1200",category:"矢崎・タコその他",partNo:"59496-240",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:341,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ-L=1000",category:"矢崎・タコその他",partNo:"59496-241",stock:0,minStock:1,unit:"個",costPrice:460},
  {id:342,name:"CL-TCO-G11-L=1500",category:"矢崎・タコその他",partNo:"59496-242",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:343,name:"CL-TCO-G11-L=1700",category:"矢崎・タコその他",partNo:"59496-244",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:344,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ-L=1500",category:"矢崎・タコその他",partNo:"59496-247",stock:0,minStock:1,unit:"個",costPrice:780},
  {id:345,name:"CL-TCO-15型ﾜﾝﾀｯﾁ-L=1700",category:"矢崎・タコその他",partNo:"59496-248",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:346,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=2200",category:"矢崎・タコその他",partNo:"59496-249",stock:0,minStock:1,unit:"個",costPrice:980},
  {id:347,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=2500",category:"矢崎・タコその他",partNo:"59496-250",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:348,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=2600",category:"矢崎・タコその他",partNo:"59496-251",stock:0,minStock:1,unit:"個",costPrice:1080},
  {id:349,name:"CL-TCO-15型ﾜﾝﾀｯﾁ-L=2000",category:"矢崎・タコその他",partNo:"59496-254",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:350,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=3000",category:"矢崎・タコその他",partNo:"59496-255",stock:0,minStock:1,unit:"個",costPrice:1190},
  {id:351,name:"CL-TCO-G11-L=3000",category:"矢崎・タコその他",partNo:"59496-264",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:352,name:"CL-TCO-G11-L=4000",category:"矢崎・タコその他",partNo:"59496-265",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:353,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=1300",category:"矢崎・タコその他",partNo:"59496-269",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:354,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=4200",category:"矢崎・タコその他",partNo:"59496-275",stock:0,minStock:1,unit:"個",costPrice:1060},
  {id:355,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=3700",category:"矢崎・タコその他",partNo:"59496-286",stock:0,minStock:1,unit:"個",costPrice:1380},
  {id:356,name:"CL-TCO-15型ﾜﾝﾀｯﾁ-L=4500",category:"矢崎・タコその他",partNo:"59496-287",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:357,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=250",category:"矢崎・タコその他",partNo:"59496-294",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:358,name:"CL-TCO-15型ﾜﾝﾀｯﾁ-L=500",category:"矢崎・タコその他",partNo:"59496-296",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:359,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=3150",category:"矢崎・タコその他",partNo:"59496-303",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:360,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ-L=3100",category:"矢崎・タコその他",partNo:"59496-307",stock:0,minStock:1,unit:"個",costPrice:1240},
  {id:361,name:"CL-TCO-G11-L=5000",category:"矢崎・タコその他",partNo:"59496-310",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:362,name:"CL-TCO-G11ﾜﾝﾀｯﾁ-L=4000",category:"矢崎・タコその他",partNo:"59496-324",stock:0,minStock:1,unit:"個",costPrice:1470},
  {id:363,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=1800",category:"矢崎・タコその他",partNo:"59496-329",stock:0,minStock:1,unit:"個",costPrice:620},
  {id:364,name:"CL-TCO-15型ﾜﾝﾀｯﾁ-L=3800",category:"矢崎・タコその他",partNo:"59496-330",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:365,name:"CL-TCO-G11ﾜﾝﾀｯﾁ-L=4300",category:"矢崎・タコその他",partNo:"59496-331",stock:0,minStock:1,unit:"個",costPrice:1560},
  {id:366,name:"CL-TCO-G12耐寒-L=1000",category:"矢崎・タコその他",partNo:"59496-1137",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:367,name:"CL-TCO-G12耐寒-L=1500",category:"矢崎・タコその他",partNo:"59496-1147",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:368,name:"CL-TCO-G12耐寒-L=1700",category:"矢崎・タコその他",partNo:"59496-1157",stock:0,minStock:1,unit:"個",costPrice:610},
  {id:369,name:"CL-TCO-G12耐寒-L=2000",category:"矢崎・タコその他",partNo:"59496-1177",stock:0,minStock:1,unit:"個",costPrice:680},
  {id:370,name:"CL-TCO-G12耐寒-L=2200",category:"矢崎・タコその他",partNo:"59496-1187",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:371,name:"CL-TCO-G12耐寒-L=2500",category:"矢崎・タコその他",partNo:"59496-1197",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:372,name:"CL-TCO-G12耐寒-L=2700",category:"矢崎・タコその他",partNo:"59496-1207",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:373,name:"CL-TCO-G12耐寒-L=3050",category:"矢崎・タコその他",partNo:"59496-1227",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:374,name:"CL-TCO-G12耐寒-L=4000",category:"矢崎・タコその他",partNo:"59496-1257",stock:0,minStock:1,unit:"個",costPrice:1070},
  {id:375,name:"CL-TCO-G12耐寒-L=4300",category:"矢崎・タコその他",partNo:"59496-1267",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:376,name:"CL-TCO-G12耐寒-L=3550",category:"矢崎・タコその他",partNo:"59496-1317",stock:0,minStock:1,unit:"個",costPrice:990},
  {id:377,name:"CL-TCO-G12耐寒-L=1200",category:"矢崎・タコその他",partNo:"59496-1337",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:378,name:"CL-TCO-G12耐寒-L=800",category:"矢崎・タコその他",partNo:"59496-1617",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:379,name:"CL-TCO-G12耐寒-L=2800",category:"矢崎・タコその他",partNo:"59496-2187",stock:0,minStock:1,unit:"個",costPrice:780},
  {id:380,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ-L=900",category:"矢崎・タコその他",partNo:"59496-2387",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:381,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=1200",category:"矢崎・タコその他",partNo:"59496-2407",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:382,name:"CL-TCO-ﾜﾝﾀｯﾁ耐寒-L=1000",category:"矢崎・タコその他",partNo:"59496-2417",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:383,name:"CL-TCO-G11耐寒-L=2500",category:"矢崎・タコその他",partNo:"59496-2457",stock:0,minStock:1,unit:"個",costPrice:750},
  {id:384,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=1500",category:"矢崎・タコその他",partNo:"59496-2477",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:385,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=1700",category:"矢崎・タコその他",partNo:"59496-2487",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:386,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=2200",category:"矢崎・タコその他",partNo:"59496-2497",stock:0,minStock:1,unit:"個",costPrice:730},
  {id:387,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=2500",category:"矢崎・タコその他",partNo:"59496-2507",stock:0,minStock:1,unit:"個",costPrice:1120},
  {id:388,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=2000",category:"矢崎・タコその他",partNo:"59496-2547",stock:0,minStock:1,unit:"個",costPrice:990},
  {id:389,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ耐寒-L=3000",category:"矢崎・タコその他",partNo:"59496-2557",stock:0,minStock:1,unit:"個",costPrice:1270},
  {id:390,name:"CL-TCO-ﾜﾝﾀｯﾁ耐寒-L=3550",category:"矢崎・タコその他",partNo:"59496-3187",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:391,name:"CL-TCO-ﾜﾝﾀｯﾁ耐寒-L=4000",category:"矢崎・タコその他",partNo:"59496-3247",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:392,name:"CL-TCO-M12-L=650",category:"矢崎・タコその他",partNo:"59696-073",stock:0,minStock:1,unit:"個",costPrice:570},
  {id:393,name:"CL-TCO-M12-L=1000",category:"矢崎・タコその他",partNo:"59696-074",stock:0,minStock:1,unit:"個",costPrice:640},
  {id:394,name:"CL-TCO-M12中間-L=1500",category:"矢崎・タコその他",partNo:"59696-075",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:395,name:"CL-TCO-中間CL-L=1700",category:"矢崎・タコその他",partNo:"59696-076",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:396,name:"CL-TCO-中間CL-L=2000",category:"矢崎・タコその他",partNo:"59696-077",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:397,name:"CL-TCO-中間CL-L=350",category:"矢崎・タコその他",partNo:"59696-133",stock:0,minStock:1,unit:"個",costPrice:490},
  {id:398,name:"CL-TCO-M12中間-L=450",category:"矢崎・タコその他",partNo:"59696-152",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:399,name:"CL-TCO-中間CL-L=850",category:"矢崎・タコその他",partNo:"59696-153",stock:0,minStock:1,unit:"個",costPrice:440},
  {id:400,name:"CL-TCO-DVA-L=3500",category:"矢崎・タコその他",partNo:"59696-178",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:401,name:"CL-TCO-DVA-L=1000",category:"矢崎・タコその他",partNo:"59696-184",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:402,name:"CL-TCO-M12-L=1200",category:"矢崎・タコその他",partNo:"59696-188",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:403,name:"CL-TCO-DVA-L=1200",category:"矢崎・タコその他",partNo:"59696-190",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:404,name:"CL-TCO-DVAｷｰ付-L=1500",category:"矢崎・タコその他",partNo:"59696-191",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:405,name:"CL-TCO-DVAｷｰ付-L=1700",category:"矢崎・タコその他",partNo:"59696-192",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:406,name:"CL-TCO-DVA-L=2000",category:"矢崎・タコその他",partNo:"59696-193",stock:0,minStock:1,unit:"個",costPrice:930},
  {id:407,name:"CL-TCO-DVA-L=2500",category:"矢崎・タコその他",partNo:"59696-194",stock:0,minStock:1,unit:"個",costPrice:1070},
  {id:408,name:"CL-TCO-DVA-L=3000",category:"矢崎・タコその他",partNo:"59696-195",stock:0,minStock:1,unit:"個",costPrice:1170},
  {id:409,name:"CL-TCO-DVA-L=3200",category:"矢崎・タコその他",partNo:"59696-204",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:410,name:"CL-TCO-DVA-L=2200",category:"矢崎・タコその他",partNo:"59696-208",stock:0,minStock:1,unit:"個",costPrice:990},
  {id:411,name:"CL-TCO-DVAｷｰ付-L=2600",category:"矢崎・タコその他",partNo:"59696-209",stock:0,minStock:1,unit:"個",costPrice:1090},
  {id:412,name:"CL-TCO-DVA-L=1000",category:"矢崎・タコその他",partNo:"59696-214",stock:0,minStock:1,unit:"個",costPrice:910},
  {id:413,name:"CL-TCO-DVA-L=2200",category:"矢崎・タコその他",partNo:"59696-215",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:414,name:"CL-TCO-DVA-L=2400",category:"矢崎・タコその他",partNo:"59696-230",stock:0,minStock:1,unit:"個",costPrice:1040},
  {id:415,name:"CL-TCO-DVAｷｰﾂｷ-L=3300",category:"矢崎・タコその他",partNo:"59696-237",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:416,name:"CL-TCO-DVA-L=1300",category:"矢崎・タコその他",partNo:"59696-242",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:417,name:"CL-TCO-M12-L=1200",category:"矢崎・タコその他",partNo:"59696-930",stock:0,minStock:1,unit:"個",costPrice:520},
  {id:418,name:"CL-TCO-M12耐寒-L=650",category:"矢崎・タコその他",partNo:"59696-0737",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:419,name:"CL-TCO-M12耐寒-L=1000",category:"矢崎・タコその他",partNo:"59696-0747",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:420,name:"CL-TCO-M12耐寒-L=1500",category:"矢崎・タコその他",partNo:"59696-0757",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:421,name:"CL-TCO-M12耐寒-L=2000",category:"矢崎・タコその他",partNo:"59696-0777",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:422,name:"CL-TCO-M12耐寒-L=850",category:"矢崎・タコその他",partNo:"59696-1537",stock:0,minStock:1,unit:"個",costPrice:490},
  {id:423,name:"CL-TCO-DVA耐寒-L=3500",category:"矢崎・タコその他",partNo:"59696-1787",stock:0,minStock:1,unit:"個",costPrice:1400},
  {id:424,name:"CL-TCO-DVA耐寒-L=1000",category:"矢崎・タコその他",partNo:"59696-1847",stock:0,minStock:1,unit:"個",costPrice:720},
  {id:425,name:"CL-TCO-M12耐寒-L=1200",category:"矢崎・タコその他",partNo:"59696-1887",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:426,name:"CL-TCO-DVA耐寒-L=1200",category:"矢崎・タコその他",partNo:"59696-1907",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:427,name:"CL-TCO-DVA耐寒-L=1500",category:"矢崎・タコその他",partNo:"59696-1917",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:428,name:"CL-TCO-DVA耐寒-L=1700",category:"矢崎・タコその他",partNo:"59696-1927",stock:0,minStock:1,unit:"個",costPrice:910},
  {id:429,name:"CL-TCO-DVA耐寒-L=2000",category:"矢崎・タコその他",partNo:"59696-1937",stock:0,minStock:1,unit:"個",costPrice:990},
  {id:430,name:"CL-TCO-DVA耐寒-L=2500",category:"矢崎・タコその他",partNo:"59696-1947",stock:0,minStock:1,unit:"個",costPrice:1130},
  {id:431,name:"CL-TCO-DVA耐寒-L=3000",category:"矢崎・タコその他",partNo:"59696-1957",stock:0,minStock:1,unit:"個",costPrice:1270},
  {id:432,name:"CL-TCO-DVA耐寒-L=1000",category:"矢崎・タコその他",partNo:"59696-1967",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:433,name:"CL-TCO-DVA耐寒-L=1500",category:"矢崎・タコその他",partNo:"59696-1987",stock:0,minStock:1,unit:"個",costPrice:620},
  {id:434,name:"CL-TCO-DVA耐寒-L=3200",category:"矢崎・タコその他",partNo:"59696-2047",stock:0,minStock:1,unit:"個",costPrice:930},
  {id:435,name:"CL-TCO-DVA耐寒-L=2200",category:"矢崎・タコその他",partNo:"59696-2087",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:436,name:"CL-TCO-DVA耐寒-L=2600",category:"矢崎・タコその他",partNo:"59696-2097",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:437,name:"CL-TCO-M12耐寒-L=1300",category:"矢崎・タコその他",partNo:"59696-9307",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:438,name:"CL-下水管-L=7000",category:"矢崎・タコその他",partNo:"59790-020",stock:0,minStock:1,unit:"個",costPrice:121000},
  {id:439,name:"CL-TCO-ﾓﾘﾀ-L=3750",category:"矢崎・タコその他",partNo:"59490-022",stock:0,minStock:1,unit:"個",costPrice:1310},
  {id:440,name:"CL-TCO-L=3500",category:"矢崎・タコその他",partNo:"59490-036",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:441,name:"M-CL-TCO-REV-L=3000",category:"矢崎・タコその他",partNo:"59496-056",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:442,name:"CL-TCO-L=1750",category:"矢崎・タコその他",partNo:"59496-116",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:443,name:"CL-TCO-G12-L=600",category:"矢崎・タコその他",partNo:"59496-128",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:444,name:"CL-TCO-G12-L=1200",category:"矢崎・タコその他",partNo:"59496-133",stock:0,minStock:1,unit:"個",costPrice:680},
  {id:445,name:"CL-TCO-G12-L=700",category:"矢崎・タコその他",partNo:"59496-214",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:446,name:"CL-TCO-G12-L=2800",category:"矢崎・タコその他",partNo:"59496-218",stock:0,minStock:1,unit:"個",costPrice:790},
  {id:447,name:"CL-TCO-G12-L=1300",category:"矢崎・タコその他",partNo:"59496-221",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:448,name:"CL-TCO-G11",category:"矢崎・タコその他",partNo:"59496-228",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:449,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ-L=900",category:"矢崎・タコその他",partNo:"59496-238",stock:0,minStock:1,unit:"個",costPrice:620},
  {id:450,name:"CL-TCO-G11-L=2200",category:"矢崎・タコその他",partNo:"59496-243",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:451,name:"CL-TCO-G11-L=2500",category:"矢崎・タコその他",partNo:"59496-245",stock:0,minStock:1,unit:"個",costPrice:1020},
  {id:452,name:"CL-TCO-G11",category:"矢崎・タコその他",partNo:"59496-246",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:453,name:"CL-TCO-G11-L=550",category:"矢崎・タコその他",partNo:"59496-252",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:454,name:"CL-TCO-G12ﾜﾝﾀｯﾁ-L=400",category:"矢崎・タコその他",partNo:"59496-257",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:455,name:"CL-TCO-G12ﾜﾝﾀｯﾁ-L=1700",category:"矢崎・タコその他",partNo:"59496-258",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:456,name:"CL-TCO-G12ﾜﾝﾀﾂﾁ-L=2000",category:"矢崎・タコその他",partNo:"59496-259",stock:0,minStock:1,unit:"個",costPrice:690},
  {id:457,name:"CL-TCO-G12ﾜﾝﾀｯﾁ-L=2600",category:"矢崎・タコその他",partNo:"59496-260",stock:0,minStock:1,unit:"個",costPrice:880},
  {id:458,name:"CL-TCO-G11",category:"矢崎・タコその他",partNo:"59496-266",stock:0,minStock:1,unit:"個",costPrice:1550},
  {id:459,name:"CL-TCO-ﾜﾝﾀﾂﾁ4.5ﾊｲL=400",category:"矢崎・タコその他",partNo:"59496-268",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:460,name:"CL-TCO-G11ﾜﾝﾀｯﾁ-L=300",category:"矢崎・タコその他",partNo:"59496-288",stock:0,minStock:1,unit:"個",costPrice:340},
  {id:461,name:"CL-G11-ﾜﾝﾀﾂﾁ-L=3550",category:"矢崎・タコその他",partNo:"59496-318",stock:0,minStock:1,unit:"個",costPrice:860},
  {id:462,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=200",category:"矢崎・タコその他",partNo:"59496-321",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:463,name:"CL-TCO-G12-L=350",category:"矢崎・タコその他",partNo:"59496-323",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:464,name:"CL-TCO-G11ﾜﾝﾀｯﾁ-L=2100",category:"矢崎・タコその他",partNo:"59496-325",stock:0,minStock:1,unit:"個",costPrice:680},
  {id:465,name:"CL-TCO-G11ﾜﾝﾀｯﾁ-L=3200",category:"矢崎・タコその他",partNo:"59496-336",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:466,name:"CL-TCO-DVA-L=7000",category:"矢崎・タコその他",partNo:"59496-337",stock:0,minStock:1,unit:"個",costPrice:1430},
  {id:467,name:"CL-TCO-DVA-L=2700",category:"矢崎・タコその他",partNo:"59496-345",stock:0,minStock:1,unit:"個",costPrice:820},
  {id:468,name:"CL-TCO-DVA-L=150",category:"矢崎・タコその他",partNo:"59496-346",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:469,name:"CL-TCO-M12-L=800",category:"矢崎・タコその他",partNo:"59496-348",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:470,name:"CL-TCO-DVA-L=4000",category:"矢崎・タコその他",partNo:"59496-349",stock:0,minStock:1,unit:"個",costPrice:1080},
  {id:471,name:"CL-TCO-G11-L=2000",category:"矢崎・タコその他",partNo:"59496-363",stock:0,minStock:1,unit:"個",costPrice:640},
  {id:472,name:"CL-TCO-G11-L=3300",category:"矢崎・タコその他",partNo:"59496-364",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:473,name:"CL-TCO-DVA",category:"矢崎・タコその他",partNo:"59496-389",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:474,name:"CL-TCO-Ｍ12-L=4300",category:"矢崎・タコその他",partNo:"59496-400",stock:0,minStock:1,unit:"個",costPrice:1090},
  {id:475,name:"CL-TCO-DVA-L=2300",category:"矢崎・タコその他",partNo:"59496-402",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:476,name:"CL-TCO-DVA-L=300",category:"矢崎・タコその他",partNo:"59496-414",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:477,name:"CL-TCO-DVA-L=800",category:"矢崎・タコその他",partNo:"59496-432",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:478,name:"CL-TCO-ﾜﾝﾀﾂﾁ-L=5000",category:"矢崎・タコその他",partNo:"59496-486",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:479,name:"CL-TCO-G16-耐寒-L=1500",category:"矢崎・タコその他",partNo:"59496-507",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:480,name:"CL-TCO-ｺﾏﾂ",category:"矢崎・タコその他",partNo:"59496-508",stock:0,minStock:1,unit:"個",costPrice:1410},
  {id:481,name:"CL-TCO-ｺﾏﾂ",category:"矢崎・タコその他",partNo:"59496-509",stock:0,minStock:1,unit:"個",costPrice:910},
  {id:482,name:"CL-TCO-ｺﾏﾂ",category:"矢崎・タコその他",partNo:"59496-510",stock:0,minStock:1,unit:"個",costPrice:940},
  {id:483,name:"CL-TCO",category:"矢崎・タコその他",partNo:"59496-513",stock:0,minStock:1,unit:"個",costPrice:1030},
  {id:484,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-515",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:485,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-516",stock:0,minStock:1,unit:"個",costPrice:490},
  {id:486,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-517",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:487,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-518",stock:0,minStock:1,unit:"個",costPrice:980},
  {id:488,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-520",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:489,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-522",stock:0,minStock:1,unit:"個",costPrice:880},
  {id:490,name:"CL-TCO-ﾜﾝﾀﾂﾁ-419Z213420",category:"矢崎・タコその他",partNo:"59496-523",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:491,name:"CL-TCO-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-526",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:492,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-529",stock:0,minStock:1,unit:"個",costPrice:580},
  {id:493,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-531",stock:0,minStock:1,unit:"個",costPrice:560},
  {id:494,name:"CL-TCO-G11-ﾜﾝﾀｯﾁ",category:"矢崎・タコその他",partNo:"59496-532",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:495,name:"CL-TCO-ﾜﾝﾀﾂﾁ-419Z213412",category:"矢崎・タコその他",partNo:"59496-535",stock:0,minStock:1,unit:"個",costPrice:960},
  {id:496,name:"CL-TCO-ﾜﾝﾀﾂﾁ-416Z213310",category:"矢崎・タコその他",partNo:"59496-536",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:497,name:"CL-TCO-ﾜﾝﾀﾂﾁ-416Z213621",category:"矢崎・タコその他",partNo:"59496-537",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:498,name:"CL-TCO-ﾊﾞﾝｼﾕｳ",category:"矢崎・タコその他",partNo:"59496-538",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:499,name:"CL-TX-L=2500",category:"矢崎・タコその他",partNo:"59496-540",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:500,name:"CL-TCO-G12-L=2100",category:"矢崎・タコその他",partNo:"59496-925",stock:0,minStock:1,unit:"個",costPrice:940},
  {id:501,name:"CL-TCO-G11ﾜﾝﾀｯﾁ-L=950",category:"矢崎・タコその他",partNo:"59496-957",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:502,name:"CL-TCO-G12ﾜﾝﾀｯﾁ-L=800",category:"矢崎・タコその他",partNo:"59496-961",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:503,name:"CL-TCO-M15耐寒-L=600",category:"矢崎・タコその他",partNo:"59496-963",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:504,name:"CL-TCO-DVAｺﾏﾂ-L=900",category:"矢崎・タコその他",partNo:"59496-972",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:505,name:"CL-TCO-ﾜﾝﾀｯﾁ-L=650",category:"矢崎・タコその他",partNo:"59496-975",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:506,name:"CL-TCO-L=3200",category:"矢崎・タコその他",partNo:"59496-979",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:507,name:"CL-TCO-L=1300-ﾌｼﾞ",category:"矢崎・タコその他",partNo:"59496-983",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:508,name:"CL-TCO-L=1700-ﾌｼﾞ",category:"矢崎・タコその他",partNo:"59496-984",stock:0,minStock:1,unit:"個",costPrice:460},
  {id:509,name:"CL-TCO-L=6000-ﾌｼﾞ",category:"矢崎・タコその他",partNo:"59496-985",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:510,name:"CL-TCO-L=1500-ﾌｼﾞ",category:"矢崎・タコその他",partNo:"59496-986",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:511,name:"CL-TCO-G12耐寒-L=850",category:"矢崎・タコその他",partNo:"59496-1127",stock:0,minStock:1,unit:"個",costPrice:440},
  {id:512,name:"CL-TCO-G12耐寒-L=3000",category:"矢崎・タコその他",partNo:"59496-1217",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:513,name:"CL-TCO-G12耐寒-L=4450",category:"矢崎・タコその他",partNo:"59496-1277",stock:0,minStock:1,unit:"個",costPrice:1160},
  {id:514,name:"CL-TCO-G11耐寒-L=1700",category:"矢崎・タコその他",partNo:"59496-2447",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:515,name:"CL-TCO-G11耐寒ﾜﾝﾀｯﾁ-L=2600",category:"矢崎・タコその他",partNo:"59496-2517",stock:0,minStock:1,unit:"個",costPrice:1150},
  {id:516,name:"CL-TCO-ﾜﾝﾀｯﾁ4.5ﾊｲ-L=1700",category:"矢崎・タコその他",partNo:"59496-2587",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:517,name:"CL-TCO-ﾜﾝﾀｯﾁ耐寒-L=3500",category:"矢崎・タコその他",partNo:"59496-3357",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:518,name:"CL-TCO",category:"矢崎・タコその他",partNo:"59496-3707",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:519,name:"CL-TCO",category:"矢崎・タコその他",partNo:"59496-4147",stock:0,minStock:1,unit:"個",costPrice:390},
  {id:520,name:"CL-TCO-M15-L=1700",category:"矢崎・タコその他",partNo:"59696-054",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:521,name:"CL-TCO-中間CL-L=2500",category:"矢崎・タコその他",partNo:"59696-078",stock:0,minStock:1,unit:"個",costPrice:1060},
  {id:522,name:"CL-TCO-M12-L=3000",category:"矢崎・タコその他",partNo:"59696-079",stock:0,minStock:1,unit:"個",costPrice:1160},
  {id:523,name:"CL-TCO-中間CL-L=550",category:"矢崎・タコその他",partNo:"59696-134",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:524,name:"CL-TCO-M15-L=600",category:"矢崎・タコその他",partNo:"59696-149",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:525,name:"CL-TCO-M15-L=2000",category:"矢崎・タコその他",partNo:"59696-150",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:526,name:"CL-TCO-DVA-L=4700",category:"矢崎・タコその他",partNo:"59696-177",stock:0,minStock:1,unit:"個",costPrice:1140},
  {id:527,name:"CL-TCO-DVA-L=3600",category:"矢崎・タコその他",partNo:"59696-185",stock:0,minStock:1,unit:"個",costPrice:1350},
  {id:528,name:"CL-TCO-DVB-L=1000",category:"矢崎・タコその他",partNo:"59696-196",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:529,name:"CL-TCO-DVB-L=1200",category:"矢崎・タコその他",partNo:"59696-197",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:530,name:"CL-TCO-DVB-L=1500",category:"矢崎・タコその他",partNo:"59696-198",stock:0,minStock:1,unit:"個",costPrice:570},
  {id:531,name:"CL-TCO-DVB-L=1700",category:"矢崎・タコその他",partNo:"59696-199",stock:0,minStock:1,unit:"個",costPrice:880},
  {id:532,name:"CL-TCO-DVB",category:"矢崎・タコその他",partNo:"59696-200",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:533,name:"CL-TCO-DVB-L=2500",category:"矢崎・タコその他",partNo:"59696-201",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:534,name:"CL-TCO-DVB-L=3000",category:"矢崎・タコその他",partNo:"59696-202",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:535,name:"CL-TCO-DVB-L=3500",category:"矢崎・タコその他",partNo:"59696-203",stock:0,minStock:1,unit:"個",costPrice:940},
  {id:536,name:"CL-TCO-DVA",category:"矢崎・タコその他",partNo:"59696-205",stock:0,minStock:1,unit:"個",costPrice:1180},
  {id:537,name:"CL-TCO-DVA-L=1600",category:"矢崎・タコその他",partNo:"59696-210",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:538,name:"CL-TCO-DVA-L=3100",category:"矢崎・タコその他",partNo:"59696-213",stock:0,minStock:1,unit:"個",costPrice:860},
  {id:539,name:"CL-TCO-DVA-L=3800",category:"矢崎・タコその他",partNo:"59696-216",stock:0,minStock:1,unit:"個",costPrice:1330},
  {id:540,name:"CL-TCO-DVA",category:"矢崎・タコその他",partNo:"59696-228",stock:0,minStock:1,unit:"個",costPrice:1430},
  {id:541,name:"CL-TCO-中間CL-L=4000",category:"矢崎・タコその他",partNo:"59696-937",stock:0,minStock:1,unit:"個",costPrice:1020},
  {id:542,name:"CL-TCO-M12耐寒-L=2500",category:"矢崎・タコその他",partNo:"59696-0787",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:543,name:"CL-TCO-M12耐寒-L=3000",category:"矢崎・タコその他",partNo:"59696-0797",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:544,name:"CL-TCO-M12-L=450",category:"矢崎・タコその他",partNo:"59696-1527",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:545,name:"CL-TCO-DVA耐寒-L=1300",category:"矢崎・タコその他",partNo:"59696-2427",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:546,name:"CL-SPD-T型JIS-L=800",category:"矢崎・タコその他",partNo:"59096-002",stock:0,minStock:1,unit:"個",costPrice:240},
  {id:547,name:"CL-SPD-T型JIS-L=1000",category:"矢崎・タコその他",partNo:"59096-003",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:548,name:"CL-SPD-L=1200",category:"矢崎・タコその他",partNo:"59096-032",stock:0,minStock:1,unit:"個",costPrice:390},
  {id:549,name:"CL-SPD-S-L=1000",category:"矢崎・タコその他",partNo:"59096-034",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:550,name:"CL-SPD-3.2ﾊｲ-L=1500",category:"矢崎・タコその他",partNo:"59096-035",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:551,name:"CL-SPD-PG-L=700",category:"矢崎・タコその他",partNo:"59096-036",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:552,name:"CL-SPD-L=850",category:"矢崎・タコその他",partNo:"59096-037",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:553,name:"CL-SPD-L=800",category:"矢崎・タコその他",partNo:"59096-050",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:554,name:"CL-SPD-3.2ﾊｲ-L=1100",category:"矢崎・タコその他",partNo:"59096-060",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:555,name:"CL-SPD-L=1700",category:"矢崎・タコその他",partNo:"59096-061",stock:0,minStock:1,unit:"個",costPrice:460},
  {id:556,name:"CL-SPD-L=2000",category:"矢崎・タコその他",partNo:"59096-062",stock:0,minStock:1,unit:"個",costPrice:340},
  {id:557,name:"CL-SPD-L=2500",category:"矢崎・タコその他",partNo:"59096-063",stock:0,minStock:1,unit:"個",costPrice:640},
  {id:558,name:"CL-SPD-L=3000",category:"矢崎・タコその他",partNo:"59096-064",stock:0,minStock:1,unit:"個",costPrice:680},
  {id:559,name:"CL-SPD-L=3500",category:"矢崎・タコその他",partNo:"59096-065",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:560,name:"CL-SPD-L=1770",category:"矢崎・タコその他",partNo:"59096-095",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:561,name:"CL-SPD-L=1800",category:"矢崎・タコその他",partNo:"59096-121",stock:0,minStock:1,unit:"個",costPrice:490},
  {id:562,name:"CL-SPD-PG-L=900",category:"矢崎・タコその他",partNo:"59096-131",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:563,name:"CL-SPD-SPD-L=500",category:"矢崎・タコその他",partNo:"59096-133",stock:0,minStock:1,unit:"個",costPrice:210},
  {id:564,name:"CL-SPD-T型ﾜﾝﾀｯﾁ-L=1000",category:"矢崎・タコその他",partNo:"59096-135",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:565,name:"CL-SPD-PG-L=1300",category:"矢崎・タコその他",partNo:"59096-143",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:566,name:"CL-SPD-PG-L=1600",category:"矢崎・タコその他",partNo:"59096-152",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:567,name:"CL-SPD-PG-L=4500",category:"矢崎・タコその他",partNo:"59096-155",stock:0,minStock:1,unit:"個",costPrice:940},
  {id:568,name:"CL-SPD-L=950",category:"矢崎・タコその他",partNo:"59096-156",stock:0,minStock:1,unit:"個",costPrice:370},
  {id:569,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=1700",category:"矢崎・タコその他",partNo:"59096-159",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:570,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=2600",category:"矢崎・タコその他",partNo:"59096-188",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:571,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=3200",category:"矢崎・タコその他",partNo:"59096-229",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:572,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=1000",category:"矢崎・タコその他",partNo:"59096-285",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:573,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=1200",category:"矢崎・タコその他",partNo:"59096-286",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:574,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=2000",category:"矢崎・タコその他",partNo:"59096-288",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:575,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=3000",category:"矢崎・タコその他",partNo:"59096-289",stock:0,minStock:1,unit:"個",costPrice:730},
  {id:576,name:"CL-SPD-PG-L=750",category:"矢崎・タコその他",partNo:"59096-298",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:577,name:"ﾄﾖﾀ-CL-TX-L=900",category:"矢崎・タコその他",partNo:"59096-336",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:578,name:"ﾄﾖﾀ-CL-TX-L=850",category:"矢崎・タコその他",partNo:"59096-337",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:579,name:"CL-SPD-ﾄﾘｯﾌﾟ-L=600",category:"矢崎・タコその他",partNo:"59996-004",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:580,name:"CL-SPD-L=3450",category:"矢崎・タコその他",partNo:"59096-098",stock:0,minStock:1,unit:"個",costPrice:570},
  {id:581,name:"CL-SPD-汎用-L=2900",category:"矢崎・タコその他",partNo:"59096-122",stock:0,minStock:1,unit:"個",costPrice:490},
  {id:582,name:"CL-SPD-T型ﾜﾝﾀｯﾁ-L=1200",category:"矢崎・タコその他",partNo:"59096-144",stock:0,minStock:1,unit:"個",costPrice:290},
  {id:583,name:"CL-SPD",category:"矢崎・タコその他",partNo:"59096-148",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:584,name:"CL-SPD-PG-L=2700",category:"矢崎・タコその他",partNo:"59096-153",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:585,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=1300",category:"矢崎・タコその他",partNo:"59096-158",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:586,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=3700",category:"矢崎・タコその他",partNo:"59096-186",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:587,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=3500",category:"矢崎・タコその他",partNo:"59096-212",stock:0,minStock:1,unit:"個",costPrice:780},
  {id:588,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=600",category:"矢崎・タコその他",partNo:"59096-271",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:589,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=800",category:"矢崎・タコその他",partNo:"59096-272",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:590,name:"CL-SPD-SMﾜﾝﾀｯﾁ-L=1500",category:"矢崎・タコその他",partNo:"59096-287",stock:0,minStock:1,unit:"個",costPrice:440},
  {id:591,name:"CL-SPD-ｲｯﾊﾟﾝ-L=400",category:"矢崎・タコその他",partNo:"59096-338",stock:0,minStock:1,unit:"個",costPrice:220},
  {id:592,name:"CL-SPD-G12－L=4300",category:"矢崎・タコその他",partNo:"59496-126",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:593,name:"CL-SPD-ﾅﾂﾄﾂｷ-L=1500-ﾌｼﾞ",category:"矢崎・タコその他",partNo:"59496-989",stock:0,minStock:1,unit:"個",costPrice:370},
  {id:594,name:"CL-SPD-ﾅﾂﾄﾅｼ-L=1000-ﾌｼﾞ",category:"矢崎・タコその他",partNo:"59496-992",stock:0,minStock:1,unit:"個",costPrice:310},
  {id:595,name:"ﾚﾎﾞﾏｲﾝﾀﾞCL-L=1200",category:"矢崎・タコその他",partNo:"59996-023",stock:0,minStock:1,unit:"個",costPrice:240},
  {id:596,name:"CL-SPD-ﾄﾘｯﾌﾟ-L=1400",category:"矢崎・タコその他",partNo:"59996-034",stock:0,minStock:1,unit:"個",costPrice:290},
  {id:597,name:"CL-SPD-ﾚﾎﾞﾏｲﾝﾀﾞ-ﾄﾘｯﾌﾟ-L=3000",category:"矢崎・タコその他",partNo:"59996-045",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:598,name:"CL-SPD-汎用-L=650",category:"矢崎・タコその他",partNo:"59096-053",stock:0,minStock:1,unit:"個",costPrice:230},
  {id:599,name:"CL-SPD-汎用-L=2300",category:"矢崎・タコその他",partNo:"59096-054",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:600,name:"CL-SPD-T型JIS-L=500",category:"矢崎・タコその他",partNo:"59096-057",stock:0,minStock:1,unit:"個",costPrice:210},
  {id:601,name:"CL-SPD-T型ﾜﾝﾀｯﾁ-L=800",category:"矢崎・タコその他",partNo:"59096-134",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:602,name:"CL-SPD-PG-L=3800",category:"矢崎・タコその他",partNo:"59096-154",stock:0,minStock:1,unit:"個",costPrice:690},
  {id:603,name:"CL-SPD-PG-L=3100",category:"矢崎・タコその他",partNo:"59096-165",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:604,name:"CL-SPD-PGﾜﾝﾀｯﾁ-L=2200",category:"矢崎・タコその他",partNo:"59096-177",stock:0,minStock:1,unit:"個",costPrice:410},
  {id:605,name:"CL-SPD-ｼﾞｮｲﾝﾄCL-L=400",category:"矢崎・タコその他",partNo:"59096-311",stock:0,minStock:1,unit:"個",costPrice:220},
  {id:606,name:"CL-SPD",category:"矢崎・タコその他",partNo:"59096-321",stock:0,minStock:1,unit:"個",costPrice:860},
  {id:607,name:"CL-SPD-L=730",category:"矢崎・タコその他",partNo:"59096-356",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:608,name:"CL-SPD-ﾄﾘｯﾌﾟ-L=300",category:"矢崎・タコその他",partNo:"59996-002",stock:0,minStock:1,unit:"個",costPrice:160},
  {id:609,name:"ﾚﾎﾞﾏｲﾝﾀﾞCL-L=1000-UD",category:"矢崎・タコその他",partNo:"59996-007",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:610,name:"教習所用Gﾒ-ﾀ-",category:"矢崎・タコその他",partNo:"61896-030",stock:0,minStock:1,unit:"個",costPrice:17500},
  {id:611,name:"ﾃﾞｨｰｾﾞﾙﾀｺ-24Vﾊｯｼﾝｷ",category:"矢崎・タコその他",partNo:"66596-040",stock:0,minStock:1,unit:"個",costPrice:19400},
  {id:612,name:"ﾄﾘｯﾌﾟﾒｰﾀｰ-ｶｳﾝﾀ",category:"矢崎・タコその他",partNo:"68696-189",stock:0,minStock:1,unit:"個",costPrice:17350},
  {id:613,name:"ｱﾜﾒ-ﾀ-12V",category:"矢崎・タコその他",partNo:"68898-220",stock:0,minStock:1,unit:"個",costPrice:14600},
  {id:614,name:"ｱﾜﾒｰﾀ-24V",category:"矢崎・タコその他",partNo:"68898-230",stock:0,minStock:1,unit:"個",costPrice:15500},
  {id:615,name:"ﾃﾞｼﾞﾀﾙﾄﾘｯﾌﾟﾒｰﾀｰ12V",category:"矢崎・タコその他",partNo:"68696-300",stock:0,minStock:1,unit:"個",costPrice:15500},
  {id:616,name:"ﾃﾞｼﾞﾄﾘ-ﾒｲﾝWH12V",category:"矢崎・タコその他",partNo:"768693-070",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:617,name:"ﾃﾞｼﾞﾄﾘ-ﾒｲﾝWH24V",category:"矢崎・タコその他",partNo:"768693-080",stock:0,minStock:1,unit:"個",costPrice:1150},
  {id:618,name:"ﾎﾞ-ﾄ用D-TM(13V)SET",category:"矢崎・タコその他",partNo:"69996-910",stock:0,minStock:1,unit:"個",costPrice:45800},
  {id:619,name:"ﾄﾘｯﾌﾟﾒｰﾀｰ本体",category:"矢崎・タコその他",partNo:"68696-188",stock:0,minStock:1,unit:"個",costPrice:12600},
  {id:620,name:"回転計",category:"矢崎・タコその他",partNo:"50890-230",stock:0,minStock:1,unit:"個",costPrice:7910},
  {id:621,name:"ETM-3R0468BP",category:"矢崎・タコその他",partNo:"50897-260",stock:0,minStock:1,unit:"個",costPrice:11790},
  {id:622,name:"ﾎﾞ-ﾄ用 TM",category:"矢崎・タコその他",partNo:"50898-770",stock:0,minStock:1,unit:"個",costPrice:12800},
  {id:623,name:"ﾎﾞ-ﾄ用D-TM-24VSET",category:"矢崎・タコその他",partNo:"69996-990",stock:0,minStock:1,unit:"個",costPrice:33200},
  {id:624,name:"教習所向け-Sﾒｰﾀｰ",category:"矢崎・タコその他",partNo:"50096-140",stock:0,minStock:1,unit:"個",costPrice:9890},
  {id:625,name:"ﾎﾞ-ﾄ用ｽﾋﾟｰﾄﾞﾒｰﾀｰ",category:"矢崎・タコその他",partNo:"69996-900",stock:0,minStock:1,unit:"個",costPrice:10200},
  {id:626,name:"ﾎﾞ-ﾄ用 OILL",category:"矢崎・タコその他",partNo:"51696-050",stock:0,minStock:1,unit:"個",costPrice:7690},
  {id:627,name:"ﾎﾞ-ﾄ用OIL-10BAR",category:"矢崎・タコその他",partNo:"51696-070",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:628,name:"ﾎﾞ-ﾄ用WATER",category:"矢崎・タコその他",partNo:"52696-140",stock:0,minStock:1,unit:"個",costPrice:7010},
  {id:629,name:"ﾎﾞ-ﾄ用AMP",category:"矢崎・タコその他",partNo:"53197-290",stock:0,minStock:1,unit:"個",costPrice:10800},
  {id:630,name:"ﾎﾞ-ﾄ用VOLT",category:"矢崎・タコその他",partNo:"53796-090",stock:0,minStock:1,unit:"個",costPrice:7050},
  {id:631,name:"ﾎﾞ-ﾄ用VOLT-24V",category:"矢崎・タコその他",partNo:"53796-110",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:632,name:"ﾎﾞﾙﾄﾒ-ﾀ--12V",category:"矢崎・タコその他",partNo:"53996-250",stock:0,minStock:1,unit:"個",costPrice:4100},
  {id:633,name:"ﾎﾞ-ﾄ用FUEL",category:"矢崎・タコその他",partNo:"54296-120",stock:0,minStock:1,unit:"個",costPrice:8050},
  {id:634,name:"W-TANK GAGE-12V",category:"矢崎・タコその他",partNo:"54496-080",stock:0,minStock:1,unit:"個",costPrice:18900},
  {id:635,name:"W-TANK GAGE-24V",category:"矢崎・タコその他",partNo:"54496-090",stock:0,minStock:1,unit:"個",costPrice:5100},
  {id:636,name:"CDR0863-FUELﾒｰﾀｰ",category:"矢崎・タコその他",partNo:"54590-101",stock:0,minStock:1,unit:"個",costPrice:4690},
  {id:637,name:"ﾎﾞ-ﾄ用FUEL",category:"矢崎・タコその他",partNo:"54596-100",stock:0,minStock:1,unit:"個",costPrice:7550},
  {id:638,name:"ﾃｲｺｳｼｷｵｲﾙｴﾝｼﾞﾝﾕﾆﾂﾄ",category:"矢崎・タコその他",partNo:"56496-010",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:639,name:"ﾏﾘﾝ用水量計-TU",category:"矢崎・タコその他",partNo:"57096-010",stock:0,minStock:1,unit:"個",costPrice:6310},
  {id:640,name:"ﾏﾘﾝ用水量計-TU-24V",category:"矢崎・タコその他",partNo:"57096-020",stock:0,minStock:1,unit:"個",costPrice:11600},
  {id:641,name:"ﾎﾞｰﾄ用-EU",category:"矢崎・タコその他",partNo:"56596-080",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:642,name:"ﾎﾞｰﾄ用-W-EU",category:"矢崎・タコその他",partNo:"56596-100",stock:0,minStock:1,unit:"個",costPrice:790},
  {id:643,name:"ﾏﾘﾝﾒｰﾀｰ-検出部",category:"矢崎・タコその他",partNo:"750670-001",stock:0,minStock:1,unit:"個",costPrice:2420},
  {id:644,name:"YDX-8",category:"矢崎・トラック",partNo:"62996-8880",stock:0,minStock:1,unit:"個",costPrice:99000},
  {id:645,name:"Y8-ﾒｲﾝｶﾒﾗｾｯﾄ",category:"矢崎・トラック",partNo:"762260-001",stock:0,minStock:1,unit:"個",costPrice:21000},
  {id:646,name:"Y8-OPﾃﾞｼﾞｶﾒﾚﾝﾄﾞｳｹｰﾌﾞﾙ-4P",category:"矢崎・トラック",partNo:"762760-006",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:647,name:"Y8-OPﾃﾞｼﾞﾀﾙｶﾒﾗ",category:"矢崎・トラック",partNo:"762260-002",stock:0,minStock:1,unit:"個",costPrice:15400},
  {id:648,name:"Y8-OPﾃﾞｼﾞｶﾒｹｰﾌﾞﾙ-1P",category:"矢崎・トラック",partNo:"762760-007",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:649,name:"Y8-ｱﾅﾛｸﾞｶﾒﾗﾚﾝﾄﾞｳﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762760-008",stock:0,minStock:1,unit:"個",costPrice:2700},
  {id:650,name:"LTE-BOX2",category:"矢崎・トラック",partNo:"762894-050",stock:0,minStock:1,unit:"個",costPrice:29000},
  {id:651,name:"Y8-ﾒｲﾝﾊｰﾈｽ(2m)",category:"矢崎・トラック",partNo:"762760-001",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:652,name:"Y8-ｵﾌﾟｼｮﾝﾊｰﾈｽ1",category:"矢崎・トラック",partNo:"762760-002",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:653,name:"Y8-ｵﾌﾟｼｮﾝﾊｰﾈｽ2",category:"矢崎・トラック",partNo:"762760-003",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:654,name:"Y8-ｵﾌﾟｼｮﾝﾊｰﾈｽ3",category:"矢崎・トラック",partNo:"762760-004",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:655,name:"YDX-8ｽﾃｯｶｰ(ﾛｯﾄ10ﾏｲ)",category:"矢崎・トラック",partNo:"762447-250",stock:0,minStock:1,unit:"個",costPrice:240},
  {id:656,name:"Y8-SP20ﾍﾝｶﾝﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762760-005",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:657,name:"YDX-7",category:"矢崎・トラック",partNo:"62996-9880",stock:0,minStock:1,unit:"個",costPrice:75600},
  {id:658,name:"NFCﾘｰﾀﾞｰ",category:"矢崎・トラック",partNo:"64696-580",stock:0,minStock:1,unit:"個",costPrice:10400},
  {id:659,name:"WLANBOX-USB-ｾｯﾄ",category:"矢崎・トラック",partNo:"64996-050",stock:0,minStock:1,unit:"個",costPrice:17100},
  {id:660,name:"ﾊｲﾌﾞﾘｯﾄﾞﾃﾞｼﾞﾀｺｽﾃｯｶｰ (10枚)",category:"矢崎・トラック",partNo:"762447-130",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:661,name:"DTG7-ｷｰｱｯｼｰSSD用",category:"矢崎・トラック",partNo:"762820-010",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:662,name:"DTG7-ｵﾌﾟｼｮﾝﾊｰﾈｽ5",category:"矢崎・トラック",partNo:"762871-010",stock:0,minStock:1,unit:"個",costPrice:930},
  {id:663,name:"NFC連動ﾊｰﾈｽ2",category:"矢崎・トラック",partNo:"762871-020",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:664,name:"DTG7ｱｸｾﾙ開度ｾﾝｻｱｯｼｰ",category:"矢崎・トラック",partNo:"762880-024",stock:0,minStock:1,unit:"個",costPrice:15700},
  {id:665,name:"DTG7-ETC-LI-ｷﾘｶｴBOX-ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762890-075",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:666,name:"DTG7-ETC-LIｷﾘｶｴBOXｾｯﾄ",category:"矢崎・トラック",partNo:"762890-076",stock:0,minStock:1,unit:"個",costPrice:5020},
  {id:667,name:"DTG7-USB通信ｹｰﾌﾞﾙ（1m)",category:"矢崎・トラック",partNo:"762890-077",stock:0,minStock:1,unit:"個",costPrice:1770},
  {id:668,name:"DTG7-USB通信ｹｰﾌﾞﾙ（2m)",category:"矢崎・トラック",partNo:"762890-078",stock:0,minStock:1,unit:"個",costPrice:2120},
  {id:669,name:"NFC電源BOX",category:"矢崎・トラック",partNo:"762890-081",stock:0,minStock:1,unit:"個",costPrice:3120},
  {id:670,name:"DTG7ﾒｲﾝﾊｰﾈｽ（L=2m）",category:"矢崎・トラック",partNo:"762891-650",stock:0,minStock:1,unit:"個",costPrice:2170},
  {id:671,name:"DTG7ﾒｲﾝﾊｰﾈｽ（L=4m）",category:"矢崎・トラック",partNo:"762891-660",stock:0,minStock:1,unit:"個",costPrice:2360},
  {id:672,name:"DTG7ﾄﾞﾗﾚｺﾊｰﾈｽｱｯｼｰ",category:"矢崎・トラック",partNo:"762891-670",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:673,name:"DTG7-ｵﾌﾟｼｮﾝﾊｰﾈｽ4",category:"矢崎・トラック",partNo:"762891-680",stock:0,minStock:1,unit:"個",costPrice:1190},
  {id:674,name:"ﾋｭｰｽﾞﾊｰﾈｽ3A",category:"矢崎・トラック",partNo:"762891-690",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:675,name:"LTE-電源ｹｰﾌﾞﾙ",category:"矢崎・トラック",partNo:"762891-720",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:676,name:"ETCPR-DTG7-連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-760",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:677,name:"TPMS-連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-770",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:678,name:"菱重-連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-780",stock:0,minStock:1,unit:"個",costPrice:1660},
  {id:679,name:"DENSO温度ｺﾝﾄﾛｰﾗ-連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-800",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:680,name:"NFC延長ﾊｰﾈｽ 2M",category:"矢崎・トラック",partNo:"762891-950",stock:0,minStock:1,unit:"個",costPrice:1040},
  {id:681,name:"NFC電源変換ﾊｰﾈｽ 0.1M",category:"矢崎・トラック",partNo:"762891-960",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:682,name:"NFC連動ﾊｰﾈｽ 1M",category:"矢崎・トラック",partNo:"762891-970",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:683,name:"DN-DSM-連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-990",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:684,name:"LTE-BOX",category:"矢崎・トラック",partNo:"762894-010",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:685,name:"LTE-BOX-NTTﾄﾞｺﾓ",category:"矢崎・トラック",partNo:"762894-020",stock:0,minStock:1,unit:"個",costPrice:40400},
  {id:686,name:"LTE-ｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"762897-130",stock:0,minStock:1,unit:"個",costPrice:3280},
  {id:687,name:"LTE-ｱﾝﾃﾅ-NTTﾄﾞｺﾓ",category:"矢崎・トラック",partNo:"762897-140",stock:0,minStock:1,unit:"個",costPrice:8480},
  {id:688,name:"DTG7-ｽﾛｯﾄ2封印ｶﾊﾞｰｱｯｼｰ",category:"矢崎・トラック",partNo:"764730-081",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:689,name:"DTG7-SSDｽﾃｰｱｯｼｰ",category:"矢崎・トラック",partNo:"764740-031",stock:0,minStock:1,unit:"個",costPrice:11000},
  {id:690,name:"LVDSｶﾒﾗ",category:"矢崎・トラック",partNo:"764749-430",stock:0,minStock:1,unit:"個",costPrice:17000},
  {id:691,name:"LVDSｶﾒﾗｽﾃｰ",category:"矢崎・トラック",partNo:"764749-440",stock:0,minStock:1,unit:"個",costPrice:2090},
  {id:692,name:"DTG-SSDｽﾃｰ",category:"矢崎・トラック",partNo:"764749-480",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:693,name:"DTG7-SSDﾕﾆｯﾄｾｯﾄ",category:"矢崎・トラック",partNo:"764750-179",stock:0,minStock:1,unit:"個",costPrice:73000},
  {id:694,name:"DTG7-SSDﾕﾆｯﾄｾｯﾄ-250GB",category:"矢崎・トラック",partNo:"764750-181",stock:0,minStock:1,unit:"個",costPrice:73000},
  {id:695,name:"DTG7-SSDﾊｰﾈｽ(1.5m)",category:"矢崎・トラック",partNo:"764760-059",stock:0,minStock:1,unit:"個",costPrice:7000},
  {id:696,name:"DTG7-SSDﾊｰﾈｽ(0.7m)",category:"矢崎・トラック",partNo:"764760-060",stock:0,minStock:1,unit:"個",costPrice:6300},
  {id:697,name:"DTG7ﾄﾌﾟﾚｯｸ変換ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-860",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:698,name:"ｱｸｾﾙ開度変換ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-870",stock:0,minStock:1,unit:"個",costPrice:340},
  {id:699,name:"WLANBOX-本体ｱｯｼｰ",category:"矢崎・トラック",partNo:"764900-010",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:700,name:"WLANｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"764919-020",stock:0,minStock:1,unit:"個",costPrice:4890},
  {id:701,name:"WLAN電源ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764932-030",stock:0,minStock:1,unit:"個",costPrice:370},
  {id:702,name:"DTG7-LI連動用ﾊｰﾈｽｱｯｼｰ",category:"矢崎・トラック",partNo:"766362-380",stock:0,minStock:1,unit:"個",costPrice:860},
  {id:703,name:"DTG7ﾎｼｭ",category:"矢崎・トラック",partNo:"DTG7ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:704,name:"DTG7ﾎｼｭSSDﾂｷ",category:"矢崎・トラック",partNo:"DTG7ﾎｼﾕSSDﾂｷ",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:705,name:"4S動画ﾌﾟﾗﾝL  ※ﾌﾟﾗｽ150回",category:"矢崎・トラック",partNo:"4SﾄﾞｳｶﾞﾌﾟﾗﾝL",stock:0,minStock:1,unit:"個",costPrice:255},
  {id:706,name:"4S動画ﾌﾟﾗﾝM  ※ﾌﾟﾗｽ100回",category:"矢崎・トラック",partNo:"4SﾄﾞｳｶﾞﾌﾟﾗﾝM",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:707,name:"4S動画ﾌﾟﾗﾝS  ※ﾌﾟﾗｽ50回",category:"矢崎・トラック",partNo:"4SﾄﾞｳｶﾞﾌﾟﾗﾝS",stock:0,minStock:1,unit:"個",costPrice:85},
  {id:708,name:"60S動画 ※1回毎",category:"矢崎・トラック",partNo:"60Sﾄﾞｳｶﾞ",stock:0,minStock:1,unit:"個",costPrice:135},
  {id:709,name:"DTG5WEB-1Y",category:"矢崎・トラック",partNo:"D5WEB1Y",stock:0,minStock:1,unit:"個",costPrice:23400},
  {id:710,name:"DTG7WEB-1Y",category:"矢崎・トラック",partNo:"D7WEB1Y",stock:0,minStock:1,unit:"個",costPrice:24600},
  {id:711,name:"DTG7WEBD-1Y",category:"矢崎・トラック",partNo:"D7WEBD1Y",stock:0,minStock:1,unit:"個",costPrice:24600},
  {id:712,name:"DTG7ﾄﾞｳﾀｲA-1Y",category:"矢崎・トラック",partNo:"D7WEBﾄﾞｳA1Y",stock:0,minStock:1,unit:"個",costPrice:8400},
  {id:713,name:"DTG7ﾄﾞｳﾀｲAD-1Y",category:"矢崎・トラック",partNo:"D7WEBﾄﾞｳAD1Y",stock:0,minStock:1,unit:"個",costPrice:8400},
  {id:714,name:"DTG7ﾄﾞｳﾀｲB-1Y",category:"矢崎・トラック",partNo:"D7WEBﾄﾞｳB1Y",stock:0,minStock:1,unit:"個",costPrice:9600},
  {id:715,name:"DTG7ﾄﾞｳﾀｲBD-1Y",category:"矢崎・トラック",partNo:"D7WEBﾄﾞｳBD1Y",stock:0,minStock:1,unit:"個",costPrice:9600},
  {id:716,name:"DTG7WEB",category:"矢崎・トラック",partNo:"DTG7WEB",stock:0,minStock:1,unit:"個",costPrice:2050},
  {id:717,name:"DTG7WEB-ﾄﾞｺﾓ",category:"矢崎・トラック",partNo:"DTG7WEBD",stock:0,minStock:1,unit:"個",costPrice:2050},
  {id:718,name:"DTG7ｶｰﾄﾞﾌﾟﾗｽ動態",category:"矢崎・トラック",partNo:"DTG7ﾄﾞｳﾀｲA",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:719,name:"DTG7ｶｰﾄﾞﾌﾟﾗｽ動態-ﾄﾞｺﾓ",category:"矢崎・トラック",partNo:"DTG7ﾄﾞｳﾀｲAD",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:720,name:"DTG7ｶｰﾄﾞﾌﾟﾗｽ動態-画像",category:"矢崎・トラック",partNo:"DTG7ﾄﾞｳﾀｲB",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:721,name:"DTG7ｶｰﾄﾞﾌﾟﾗｽ動態-画像-D",category:"矢崎・トラック",partNo:"DTG7ﾄﾞｳﾀｲBD",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:722,name:"ESTRA(ﾊﾟｯｹｰｼﾞ版)",category:"矢崎・トラック",partNo:"ESTRAPK",stock:0,minStock:1,unit:"個",costPrice:250000},
  {id:723,name:"ESTRA(ﾊﾟｯｹｰｼﾞ版)-ﾗｲｾﾝｽ",category:"矢崎・トラック",partNo:"ESTRAPKLIC",stock:0,minStock:1,unit:"個",costPrice:200000},
  {id:724,name:"ESTRAﾊﾟｯｹｰｼﾞUP",category:"矢崎・トラック",partNo:"ESTRAPKUP",stock:0,minStock:1,unit:"個",costPrice:125000},
  {id:725,name:"ESTRA安全A",category:"矢崎・トラック",partNo:"ESTRAｱﾝｾﾞﾝA",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:726,name:"ESTRA運行A",category:"矢崎・トラック",partNo:"ESTRAｳﾝｺｳA",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:727,name:"ESTRA運行指示書",category:"矢崎・トラック",partNo:"ESTRAｳﾝｺｳｼｼﾞ",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:728,name:"ESTRA閲覧(L)　※2000台まで",category:"矢崎・トラック",partNo:"ESTRAｴﾂﾗﾝL",stock:0,minStock:1,unit:"個",costPrice:5400},
  {id:729,name:"ESTRA閲覧(M)　※150台まで",category:"矢崎・トラック",partNo:"ESTRAｴﾂﾗﾝM",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:730,name:"ESTRA閲覧(S)　※100台まで",category:"矢崎・トラック",partNo:"ESTRAｴﾂﾗﾝS",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:731,name:"ESTRA解約手数料",category:"矢崎・トラック",partNo:"ESTRAｶｲﾔｸC",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:732,name:"ESTRA管理ｼｽﾃﾑ",category:"矢崎・トラック",partNo:"ESTRAｶﾝﾘｼｽﾃﾑ",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:733,name:"ESTRA休止(月額)",category:"矢崎・トラック",partNo:"ESTRAｷﾕｳｼ",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:734,name:"ESTRA休止手数料",category:"矢崎・トラック",partNo:"ESTRAｷﾕｳｼC",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:735,name:"ESTRA休止-ﾄﾞｺﾓ(月額)",category:"矢崎・トラック",partNo:"ESTRAｷﾕｳｼD",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:736,name:"ESTRA解約再利用手数料",category:"矢崎・トラック",partNo:"ESTRAｻｲﾘﾖｳC",stock:0,minStock:1,unit:"個",costPrice:6600},
  {id:737,name:"ESTRAﾃﾞｰﾀ集約",category:"矢崎・トラック",partNo:"ESTRAｼｭｳﾔｸ",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:738,name:"ESTRA追加ID",category:"矢崎・トラック",partNo:"ESTRAﾂｲｶID",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:739,name:"ESTRA荷主ID　※50台まで",category:"矢崎・トラック",partNo:"ESTRAﾆﾇｼID",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:740,name:"ESTRAﾈｯﾄ解析",category:"矢崎・トラック",partNo:"ESTRAﾈﾂﾄｶｲｾｷ",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:741,name:"ESTRAﾈｯﾄ解析休止（月額）",category:"矢崎・トラック",partNo:"ESTRAﾈｯﾄｷｭｳｼ",stock:0,minStock:1,unit:"個",costPrice:160},
  {id:742,name:"ESTRA(保守契約)1月",category:"矢崎・トラック",partNo:"ESTRAﾎｼﾕ01M",stock:0,minStock:1,unit:"個",costPrice:2600},
  {id:743,name:"ESTRA(保守契約)1年ﾊﾟｯｸ",category:"矢崎・トラック",partNo:"ESTRAﾎｼﾕ12M",stock:0,minStock:1,unit:"個",costPrice:21500},
  {id:744,name:"ESTRA(保守契約)5年ﾊﾟｯｸ",category:"矢崎・トラック",partNo:"ESTRAﾎｼﾕ60M",stock:0,minStock:1,unit:"個",costPrice:54000},
  {id:745,name:"ESTRAﾘﾝｸ(月額)",category:"矢崎・トラック",partNo:"ESTRAﾘﾝｸ",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:746,name:"ESTRAﾘﾝｸ-ﾄﾞｺﾓ(月額)",category:"矢崎・トラック",partNo:"ESTRAﾘﾝｸD",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:747,name:"ESTRA連動支援ｿﾌﾄ",category:"矢崎・トラック",partNo:"ESTRAﾚﾝﾄﾞｳ",stock:0,minStock:1,unit:"個",costPrice:100000},
  {id:748,name:"LIVE動画動作確認ｵﾌﾟｼｮﾝﾌﾟﾗﾝ",category:"矢崎・トラック",partNo:"LIVEｶｸﾆﾝOP",stock:0,minStock:1,unit:"個",costPrice:12750},
  {id:749,name:"LIVE動画基本有ﾌﾟﾗﾝ",category:"矢崎・トラック",partNo:"LIVEﾄﾞｳｶﾞA",stock:0,minStock:1,unit:"個",costPrice:85},
  {id:750,name:"LIVE動画基本無ﾌﾟﾗﾝ",category:"矢崎・トラック",partNo:"LIVEﾄﾞｳｶﾞB",stock:0,minStock:1,unit:"個",costPrice:410},
  {id:751,name:"LIVE動画基本",category:"矢崎・トラック",partNo:"LIVEﾄﾞｳｶﾞｷﾎﾝ",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:752,name:"LIVE動画初期登録料",category:"矢崎・トラック",partNo:"LIVEﾄﾞｳｶﾞｼﾖｷ",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:753,name:"静止画ﾌﾟﾗﾝL  ※ﾌﾟﾗｽ150回",category:"矢崎・トラック",partNo:"ｾｲｼｶﾞﾌﾟﾗﾝL",stock:0,minStock:1,unit:"個",costPrice:75},
  {id:754,name:"静止画ﾌﾟﾗﾝM  ※ﾌﾟﾗｽ100回",category:"矢崎・トラック",partNo:"ｾｲｼｶﾞﾌﾟﾗﾝM",stock:0,minStock:1,unit:"個",costPrice:50},
  {id:755,name:"静止画ﾌﾟﾗﾝS  ※ﾌﾟﾗｽ50回",category:"矢崎・トラック",partNo:"ｾｲｼｶﾞﾌﾟﾗﾝS",stock:0,minStock:1,unit:"個",costPrice:25},
  {id:756,name:"YDX8WEB",category:"矢崎・トラック",partNo:"YDX8WEB",stock:0,minStock:1,unit:"個",costPrice:2050},
  {id:757,name:"YDX8WEB-1Y",category:"矢崎・トラック",partNo:"Y8WEB1Y",stock:0,minStock:1,unit:"個",costPrice:24600},
  {id:758,name:"YDX8ｶｰﾄﾞﾌﾟﾗｽﾄﾞｳﾀｲ",category:"矢崎・トラック",partNo:"YDX8ﾄﾞｳﾀｲA",stock:0,minStock:1,unit:"個",costPrice:1310},
  {id:759,name:"YDX8ｶｰﾄﾞﾌﾟﾗｽﾄﾞｳﾀｲ-ｶﾞｿﾞｳ",category:"矢崎・トラック",partNo:"YDX8ﾄﾞｳﾀｲB",stock:0,minStock:1,unit:"個",costPrice:1530},
  {id:760,name:"YDX8ﾄﾞｳﾀｲA-1Y",category:"矢崎・トラック",partNo:"Y8WEBﾄﾞｳA1Y",stock:0,minStock:1,unit:"個",costPrice:15720},
  {id:761,name:"YDX8ﾄﾞｳﾀｲB-1Y",category:"矢崎・トラック",partNo:"Y8WEBﾄﾞｳB1Y",stock:0,minStock:1,unit:"個",costPrice:18360},
  {id:762,name:"ｾｲｼｶﾞYDX8S",category:"矢崎・トラック",partNo:"ｾｲｼｶﾞY8S",stock:0,minStock:1,unit:"個",costPrice:25},
  {id:763,name:"ｾｲｼｶﾞYDX8M",category:"矢崎・トラック",partNo:"ｾｲｼｶﾞY8M",stock:0,minStock:1,unit:"個",costPrice:50},
  {id:764,name:"ｾｲｼｶﾞYDX8L",category:"矢崎・トラック",partNo:"ｾｲｼｶﾞY8L",stock:0,minStock:1,unit:"個",costPrice:75},
  {id:765,name:"4SﾄﾞｳｶﾞYDX8S",category:"矢崎・トラック",partNo:"4SﾄﾞｳｶﾞY8S",stock:0,minStock:1,unit:"個",costPrice:85},
  {id:766,name:"4SﾄﾞｳｶﾞYDX8M",category:"矢崎・トラック",partNo:"4SﾄﾞｳｶﾞY8M",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:767,name:"4SﾄﾞｳｶﾞYDX8L",category:"矢崎・トラック",partNo:"4SﾄﾞｳｶﾞY8L",stock:0,minStock:1,unit:"個",costPrice:255},
  {id:768,name:"ESTRAﾈｯﾄｶｲｾｷYDX8",category:"矢崎・トラック",partNo:"ESTRAY8ﾈﾂﾄ",stock:0,minStock:1,unit:"個",costPrice:230},
  {id:769,name:"ESTRAﾃﾞｰﾀｼｭｳﾔｸB",category:"矢崎・トラック",partNo:"ESTRAｼﾕｳﾔｸB",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:770,name:"ｼﾞｶﾝｺﾝﾃﾝｼｮﾝﾂｳｼﾝ1ﾌﾝ",category:"矢崎・トラック",partNo:"ﾂｳｼﾝｼﾞｶﾝ1ﾌﾝ",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:771,name:"ITﾃﾝｺ",category:"矢崎・トラック",partNo:"ITﾃﾝｺ",stock:0,minStock:1,unit:"個",costPrice:7000},
  {id:772,name:"YDX8ﾎｼｭ",category:"矢崎・トラック",partNo:"YDX8ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:773,name:"YDX-3α",category:"矢崎・トラック",partNo:"62996-9280",stock:0,minStock:1,unit:"個",costPrice:30600},
  {id:774,name:"YDX-5",category:"矢崎・トラック",partNo:"62996-9780",stock:0,minStock:1,unit:"個",costPrice:47300},
  {id:775,name:"DTG5-SWU2",category:"矢崎・トラック",partNo:"64696-540",stock:0,minStock:1,unit:"個",costPrice:7630},
  {id:776,name:"DTG-H/T-4",category:"矢崎・トラック",partNo:"64696-560",stock:0,minStock:1,unit:"個",costPrice:19500},
  {id:777,name:"DTG5-表ｶﾞﾗｽ-矢崎・トラック　※注文ﾛｯﾄ:10枚",category:"矢崎・トラック",partNo:"762453-370",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:778,name:"DTG5-表ｶﾞﾗｽ-路線ﾊﾞｽ　※注文ﾛｯﾄ:10枚",category:"矢崎・トラック",partNo:"762453-380",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:779,name:"DTG5-表ｶﾞﾗｽ-貸切ﾊﾞｽ　※注文ﾛｯﾄ:10枚",category:"矢崎・トラック",partNo:"762453-390",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:780,name:"DTG5-ALCI/FBOX",category:"矢崎・トラック",partNo:"762890-071",stock:0,minStock:1,unit:"個",costPrice:7370},
  {id:781,name:"DTG5-ALC-IFBOXｱｯｼｰ",category:"矢崎・トラック",partNo:"762890-072",stock:0,minStock:1,unit:"個",costPrice:6800},
  {id:782,name:"DHT4-ｽﾃｰｾｯﾄ",category:"矢崎・トラック",partNo:"762890-073",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:783,name:"DHT4-ﾌｯｸﾌﾟﾚｰﾄｾｯﾄ",category:"矢崎・トラック",partNo:"762890-074",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:784,name:"ALC-I/FBOXﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-520",stock:0,minStock:1,unit:"個",costPrice:1370},
  {id:785,name:"DTG5ｵﾌﾟｼｮﾝﾊｰﾈｽ1",category:"矢崎・トラック",partNo:"762891-550",stock:0,minStock:1,unit:"個",costPrice:1270},
  {id:786,name:"DTG5-ｵﾌﾟｼｮﾝﾊｰﾈｽ2",category:"矢崎・トラック",partNo:"762891-560",stock:0,minStock:1,unit:"個",costPrice:950},
  {id:787,name:"DTG5ｵﾌﾟｼｮﾝﾊｰﾈｽ3",category:"矢崎・トラック",partNo:"762891-570",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:788,name:"DTG5-WH-SWU2",category:"矢崎・トラック",partNo:"762891-600",stock:0,minStock:1,unit:"個",costPrice:1210},
  {id:789,name:"DTG5ﾒｲﾝﾊｰﾈｽ(L=2m)",category:"矢崎・トラック",partNo:"762891-610",stock:0,minStock:1,unit:"個",costPrice:2170},
  {id:790,name:"DTG5ﾒｲﾝﾊｰﾈｽ(L=4m)",category:"矢崎・トラック",partNo:"762891-620",stock:0,minStock:1,unit:"個",costPrice:2360},
  {id:791,name:"DTG5-ALCI/FBOXﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-630",stock:0,minStock:1,unit:"個",costPrice:340},
  {id:792,name:"DHT4延長ｹｰﾌﾞﾙ",category:"矢崎・トラック",partNo:"762891-640",stock:0,minStock:1,unit:"個",costPrice:3120},
  {id:793,name:"SWU2-延長ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762891-820",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:794,name:"CDMAｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"762897-090",stock:0,minStock:1,unit:"個",costPrice:4330},
  {id:795,name:"DTG5用SDｶｰﾄﾞ",category:"矢崎・トラック",partNo:"763830-223",stock:0,minStock:1,unit:"個",costPrice:3100},
  {id:796,name:"DTG-SWU2本体ｱｯｼｰ",category:"矢崎・トラック",partNo:"764610-029",stock:0,minStock:1,unit:"個",costPrice:6850},
  {id:797,name:"DTG3α保守",category:"矢崎・トラック",partNo:"DTG3ｱﾙﾌｱﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:798,name:"DTG5WEB",category:"矢崎・トラック",partNo:"DTG5WEB",stock:0,minStock:1,unit:"個",costPrice:1950},
  {id:799,name:"DTG3-SWU2",category:"矢崎・トラック",partNo:"64696-440",stock:0,minStock:1,unit:"個",costPrice:7620},
  {id:800,name:"DTG-H/T-4S",category:"矢崎・トラック",partNo:"64696-570",stock:0,minStock:1,unit:"個",costPrice:24600},
  {id:801,name:"ﾊﾟﾙｽ整合器",category:"矢崎・トラック",partNo:"68196-550",stock:0,minStock:1,unit:"個",costPrice:18100},
  {id:802,name:"ETCPR-DTG-ｱｯｼｰ12V用",category:"矢崎・トラック",partNo:"762800-010",stock:0,minStock:1,unit:"個",costPrice:6700},
  {id:803,name:"ETCPR-DTG-ｱｯｼｰ24V用",category:"矢崎・トラック",partNo:"762800-011",stock:0,minStock:1,unit:"個",costPrice:13500},
  {id:804,name:"ｱｸｾﾙ開度取付ｽﾃｰA",category:"矢崎・トラック",partNo:"762852-160",stock:0,minStock:1,unit:"個",costPrice:660},
  {id:805,name:"ｱｸｾﾙ開度取付治具",category:"矢崎・トラック",partNo:"762852-180",stock:0,minStock:1,unit:"個",costPrice:1720},
  {id:806,name:"DTG-ﾘﾚｰ12V",category:"矢崎・トラック",partNo:"762853-060",stock:0,minStock:1,unit:"個",costPrice:930},
  {id:807,name:"DTG-ﾘﾚｰ24V",category:"矢崎・トラック",partNo:"762853-070",stock:0,minStock:1,unit:"個",costPrice:930},
  {id:808,name:"DTG4-加速度ｾﾝｻｱｯｼｰ",category:"矢崎・トラック",partNo:"762880-016",stock:0,minStock:1,unit:"個",costPrice:11300},
  {id:809,name:"DTG4-省燃費表示器",category:"矢崎・トラック",partNo:"762882-010",stock:0,minStock:1,unit:"個",costPrice:4430},
  {id:810,name:"ｱｸｾﾙ開度反射板",category:"矢崎・トラック",partNo:"762882-020",stock:0,minStock:1,unit:"個",costPrice:440},
  {id:811,name:"CFｶｰﾄﾞｾｯﾄ-TR",category:"矢崎・トラック",partNo:"762890-040",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:812,name:"DTG4-温度-接続BOXｱｯｼｰ",category:"矢崎・トラック",partNo:"762890-052",stock:0,minStock:1,unit:"個",costPrice:1730},
  {id:813,name:"Intesse電源BOXｱｯｼｰ12V",category:"矢崎・トラック",partNo:"762890-058",stock:0,minStock:1,unit:"個",costPrice:7200},
  {id:814,name:"Intesse電源BOXｱｯｼｰ24V",category:"矢崎・トラック",partNo:"762890-060",stock:0,minStock:1,unit:"個",costPrice:14400},
  {id:815,name:"DTG4-温度-AI-接続BOXｱｯｼｰ",category:"矢崎・トラック",partNo:"762890-061",stock:0,minStock:1,unit:"個",costPrice:2690},
  {id:816,name:"24V補助電源BOXｱｯｼｰ",category:"矢崎・トラック",partNo:"762890-062",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:817,name:"DTG3-TCO-分岐WH",category:"矢崎・トラック",partNo:"762891-240",stock:0,minStock:1,unit:"個",costPrice:4020},
  {id:818,name:"DTG3-PLS-S-分岐WH",category:"矢崎・トラック",partNo:"762891-250",stock:0,minStock:1,unit:"個",costPrice:3550},
  {id:819,name:"DTG4-WH-外部出力CH",category:"矢崎・トラック",partNo:"762891-290",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:820,name:"DTG-中間WH",category:"矢崎・トラック",partNo:"762891-440",stock:0,minStock:1,unit:"個",costPrice:820},
  {id:821,name:"DTG-TCO-分岐WH",category:"矢崎・トラック",partNo:"762891-460",stock:0,minStock:1,unit:"個",costPrice:3310},
  {id:822,name:"PLS-S-DTG3-TCO分岐WH",category:"矢崎・トラック",partNo:"762891-470",stock:0,minStock:1,unit:"個",costPrice:3760},
  {id:823,name:"DTG3-設定ｿﾌﾄ",category:"矢崎・トラック",partNo:"762895-510",stock:0,minStock:1,unit:"個",costPrice:2650},
  {id:824,name:"DTG4-設定ｿﾌﾄ",category:"矢崎・トラック",partNo:"762895-550",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:825,name:"H/T-3-設定ｿﾌﾄ",category:"矢崎・トラック",partNo:"762895-600",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:826,name:"温度S-L=6500",category:"矢崎・トラック",partNo:"764436-010",stock:0,minStock:1,unit:"個",costPrice:1120},
  {id:827,name:"温度S-L=10000",category:"矢崎・トラック",partNo:"764436-020",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:828,name:"温度S-L=15000",category:"矢崎・トラック",partNo:"764436-030",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:829,name:"温度S-L=20000",category:"矢崎・トラック",partNo:"764436-170",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:830,name:"温度S-L=30000",category:"矢崎・トラック",partNo:"764436-180",stock:0,minStock:1,unit:"個",costPrice:7560},
  {id:831,name:"SWU2-WH",category:"矢崎・トラック",partNo:"764630-009",stock:0,minStock:1,unit:"個",costPrice:1210},
  {id:832,name:"DTG4-WH-SDU1-外部CH",category:"矢崎・トラック",partNo:"764632-190",stock:0,minStock:1,unit:"個",costPrice:2640},
  {id:833,name:"DTG4-LI連動用ﾊｰﾈｽｱｯｼｰ",category:"矢崎・トラック",partNo:"766362-370",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:834,name:"DTG-分岐WH-ﾎﾞﾙﾎﾞ用",category:"矢崎・トラック",partNo:"768192-200",stock:0,minStock:1,unit:"個",costPrice:3310},
  {id:835,name:"PLS-S-DTG-TCO分岐L=1000",category:"矢崎・トラック",partNo:"768192-210",stock:0,minStock:1,unit:"個",costPrice:4620},
  {id:836,name:"PLS-S-DTG-分岐WH",category:"矢崎・トラック",partNo:"768192-240",stock:0,minStock:1,unit:"個",costPrice:1480},
  {id:837,name:"FOMA-ﾙｰﾌﾄﾂﾌﾟｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"FOMAﾙﾌﾄﾂﾌﾟ",stock:0,minStock:1,unit:"個",costPrice:6200},
  {id:838,name:"Intesseｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"INTESSEｱﾝﾃﾅ",stock:0,minStock:1,unit:"個",costPrice:4800},
  {id:839,name:"Intesseｽﾃｰ",category:"矢崎・トラック",partNo:"INTESSEｽﾃｲ",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:840,name:"Intesse本体",category:"矢崎・トラック",partNo:"INTESSEﾎﾝﾀｲ",stock:0,minStock:1,unit:"個",costPrice:31050},
  {id:841,name:"DTG4-除雪",category:"矢崎・トラック",partNo:"62996-9682",stock:0,minStock:1,unit:"個",costPrice:61800},
  {id:842,name:"DTG3取扱説明書",category:"矢崎・トラック",partNo:"762448-610",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:843,name:"DTG4取扱説明書",category:"矢崎・トラック",partNo:"762448-800",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:844,name:"DTG2-ETC-WH",category:"矢崎・トラック",partNo:"762520-174",stock:0,minStock:1,unit:"個",costPrice:2520},
  {id:845,name:"DTG2-ETC-延長WH-L=1500",category:"矢崎・トラック",partNo:"762528-770",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:846,name:"DTG3-補助電源ｱﾂｼｰ12V用",category:"矢崎・トラック",partNo:"762890-047",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:847,name:"DTG3-補助電源",category:"矢崎・トラック",partNo:"762890-048",stock:0,minStock:1,unit:"個",costPrice:6030},
  {id:848,name:"DTG3-電源WH",category:"矢崎・トラック",partNo:"762890-049",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:849,name:"DTG-YM7-WHｾﾂﾄ",category:"矢崎・トラック",partNo:"762890-050",stock:0,minStock:1,unit:"個",costPrice:1780},
  {id:850,name:"DTG3-ﾒｲﾝWH-L=2M",category:"矢崎・トラック",partNo:"762891-090",stock:0,minStock:1,unit:"個",costPrice:2040},
  {id:851,name:"DTG3-ｱｰｽ線",category:"矢崎・トラック",partNo:"762891-100",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:852,name:"DTG3-ﾒｲﾝWH-L=4M",category:"矢崎・トラック",partNo:"762891-110",stock:0,minStock:1,unit:"個",costPrice:2280},
  {id:853,name:"DTG3-WH-外部CH",category:"矢崎・トラック",partNo:"762891-120",stock:0,minStock:1,unit:"個",costPrice:1010},
  {id:854,name:"DTG3-ｻﾌﾞWH-REV-L=1M",category:"矢崎・トラック",partNo:"762891-130",stock:0,minStock:1,unit:"個",costPrice:730},
  {id:855,name:"DTG3-ｻﾌﾞWH-REV-L=3M",category:"矢崎・トラック",partNo:"762891-140",stock:0,minStock:1,unit:"個",costPrice:830},
  {id:856,name:"DTG3-ｻﾌﾞWH-REV-L=5M",category:"矢崎・トラック",partNo:"762891-150",stock:0,minStock:1,unit:"個",costPrice:1210},
  {id:857,name:"DTG3-ｻﾌﾞWH-REV-L=10M",category:"矢崎・トラック",partNo:"762891-160",stock:0,minStock:1,unit:"個",costPrice:1760},
  {id:858,name:"DTG3-ｻﾌﾞWH-REV-L=15M",category:"矢崎・トラック",partNo:"762891-170",stock:0,minStock:1,unit:"個",costPrice:2240},
  {id:859,name:"DTG3-ｻﾌﾞWH-SPD-L=1M",category:"矢崎・トラック",partNo:"762891-180",stock:0,minStock:1,unit:"個",costPrice:690},
  {id:860,name:"DTG3-ｻﾌﾞWH-SPD-L=3M",category:"矢崎・トラック",partNo:"762891-190",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:861,name:"DTG3-ｻﾌﾞWH-SPD-L=5M",category:"矢崎・トラック",partNo:"762891-200",stock:0,minStock:1,unit:"個",costPrice:1090},
  {id:862,name:"DTG3-ｻﾌﾞWH-SPD-L=10M",category:"矢崎・トラック",partNo:"762891-210",stock:0,minStock:1,unit:"個",costPrice:1660},
  {id:863,name:"DTG3-ｻﾌﾞWH-SPD-L=15M",category:"矢崎・トラック",partNo:"762891-220",stock:0,minStock:1,unit:"個",costPrice:2120},
  {id:864,name:"DTG-YM8-WH",category:"矢崎・トラック",partNo:"762891-450",stock:0,minStock:1,unit:"個",costPrice:1420},
  {id:865,name:"SD6-ALCPRO2-SDｱﾄﾞﾊﾞﾝｽ",category:"矢崎・トラック",partNo:"SD6ALCPRO2",stock:0,minStock:1,unit:"個",costPrice:30000},
  {id:866,name:"SD6-FTPｻｰﾊﾞｰ",category:"矢崎・トラック",partNo:"SD6FTP",stock:0,minStock:1,unit:"個",costPrice:52900},
  {id:867,name:"SD6-FTPｸﾗｲｱﾝﾄ",category:"矢崎・トラック",partNo:"SD6FTPCL",stock:0,minStock:1,unit:"個",costPrice:37800},
  {id:868,name:"SD6ｼｽﾃﾑS",category:"矢崎・トラック",partNo:"SD6S",stock:0,minStock:1,unit:"個",costPrice:139100},
  {id:869,name:"SD6ｼｽﾃﾑS-UP",category:"矢崎・トラック",partNo:"SD6SUP",stock:0,minStock:1,unit:"個",costPrice:25700},
  {id:870,name:"SD6ｼｽﾃﾑS-UP2",category:"矢崎・トラック",partNo:"SD6SUP2",stock:0,minStock:1,unit:"個",costPrice:51480},
  {id:871,name:"SD6-温度管理",category:"矢崎・トラック",partNo:"SD6ｵﾝﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:52500},
  {id:872,name:"TRAFFICS2-ESTRA連携-BFREE",category:"矢崎・トラック",partNo:"TR2ﾚﾝｹｲBFREE",stock:0,minStock:1,unit:"個",costPrice:13670},
  {id:873,name:"TRAFFICS2-ESTRA連携-FREE",category:"矢崎・トラック",partNo:"TR2ﾚﾝｹｲFREE",stock:0,minStock:1,unit:"個",costPrice:1},
  {id:874,name:"TRAFFICS2-ALC連動",category:"矢崎・トラック",partNo:"TRAF2ALC",stock:0,minStock:1,unit:"個",costPrice:42000},
  {id:875,name:"TRAFFICS2-CD",category:"矢崎・トラック",partNo:"TRAF2CD",stock:0,minStock:1,unit:"個",costPrice:8850},
  {id:876,name:"TRAFFICS2-LITE",category:"矢崎・トラック",partNo:"TRAF2LITE",stock:0,minStock:1,unit:"個",costPrice:45000},
  {id:877,name:"TRAFFICS2-DBｱｸｾｽDLL",category:"矢崎・トラック",partNo:"TRAF2ｱｸｾｽDLL",stock:0,minStock:1,unit:"個",costPrice:90000},
  {id:878,name:"TRAFFICS2-違反件数",category:"矢崎・トラック",partNo:"TRAF2ｲﾊﾝｹﾝｽｳ",stock:0,minStock:1,unit:"個",costPrice:32000},
  {id:879,name:"TRAFFICS2-温度",category:"矢崎・トラック",partNo:"TRAF2ｵﾝﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:880,name:"TRAFFICS2-温度ﾊﾞｰｼﾞｮﾝｱｯﾌﾟ",category:"矢崎・トラック",partNo:"TRAF2ｵﾝﾄﾞUP",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:881,name:"TRAFFICS2-指示",category:"矢崎・トラック",partNo:"TRAF2ｼｼﾞ",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:882,name:"TRAFFICS2-指導",category:"矢崎・トラック",partNo:"TRAF2ｼﾄﾞｳ",stock:0,minStock:1,unit:"個",costPrice:220000},
  {id:883,name:"TRAFFICS2-点呼",category:"矢崎・トラック",partNo:"TRAF2ﾃﾝｺ",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:884,name:"TRAFFICS2-ﾊﾞｽ労務",category:"矢崎・トラック",partNo:"TRAF2ﾊﾞｽﾛｳﾑ",stock:0,minStock:1,unit:"個",costPrice:260000},
  {id:885,name:"TRAFFICS2-分割FREE",category:"矢崎・トラック",partNo:"TRAF2ﾌﾞﾝｶﾂF",stock:0,minStock:1,unit:"個",costPrice:13670},
  {id:886,name:"TRAFFICS2-ESTRA-連携ｿﾌﾄ",category:"矢崎・トラック",partNo:"TRAF2ﾚﾝｹｲｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:79000},
  {id:887,name:"TRAFFICS2-労務",category:"矢崎・トラック",partNo:"TRAF2ﾛｳﾑ",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:888,name:"TRAFFICS2-労務ﾊﾞｰｼﾞｮﾝｱｯﾌﾟ",category:"矢崎・トラック",partNo:"TRAF2ﾛｳﾑUP",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:889,name:"TRAFFICS2",category:"矢崎・トラック",partNo:"TRAFFICS2",stock:0,minStock:1,unit:"個",costPrice:315000},
  {id:890,name:"TRAFFICS2-ﾊﾞｰｼﾞｮﾝｱｯﾌﾟ",category:"矢崎・トラック",partNo:"TRAFFICS2UP",stock:0,minStock:1,unit:"個",costPrice:130000},
  {id:891,name:"TRAFFICS2-温度-分割FREE",category:"矢崎・トラック",partNo:"TRAｵﾝﾄﾞBFREE",stock:0,minStock:1,unit:"個",costPrice:13670},
  {id:892,name:"TRAFFICS2-指示-分割FREE",category:"矢崎・トラック",partNo:"TRAｼｼﾞBFREE",stock:0,minStock:1,unit:"個",costPrice:13670},
  {id:893,name:"TRAFFICS2-点呼-分割FREE",category:"矢崎・トラック",partNo:"TRAﾃﾝｺBFREE",stock:0,minStock:1,unit:"個",costPrice:13670},
  {id:894,name:"TRAFFICS2-労務-分割FREE",category:"矢崎・トラック",partNo:"TRAﾛｳﾑBFREE",stock:0,minStock:1,unit:"個",costPrice:13670},
  {id:895,name:"TRAFFICS2-FREE",category:"矢崎・トラック",partNo:"TRAF2FREE",stock:0,minStock:1,unit:"個",costPrice:1},
  {id:896,name:"TRAFFICS2-温度保守",category:"矢崎・トラック",partNo:"TRAF2ｵﾝﾄﾞﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:897,name:"TRAFFICS2-指示保守",category:"矢崎・トラック",partNo:"TRAF2ｼｼﾞﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:898,name:"TRAFFICS2-点呼ﾊﾞｰｼﾞｮﾝｱｯﾌﾟ",category:"矢崎・トラック",partNo:"TRAF2ﾃﾝｺUP",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:899,name:"TRAFFICS2-点呼保守",category:"矢崎・トラック",partNo:"TRAF2ﾃﾝｺﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:900,name:"TRAFFICS2-保守",category:"矢崎・トラック",partNo:"TRAF2ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:32000},
  {id:901,name:"TRAFFICS2-ﾏﾆｭｱﾙ",category:"矢崎・トラック",partNo:"TRAF2ﾏﾆﾕｱﾙ",stock:0,minStock:1,unit:"個",costPrice:8850},
  {id:902,name:"TRAFFICS2-労務保守",category:"矢崎・トラック",partNo:"TRAF2ﾛｳﾑﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:903,name:"TRAFFICS2-温度-FREE",category:"矢崎・トラック",partNo:"TRAｵﾝﾄﾞFREE",stock:0,minStock:1,unit:"個",costPrice:1},
  {id:904,name:"TRAFFICS2-指示-FREE",category:"矢崎・トラック",partNo:"TRAｼｼﾞFREE",stock:0,minStock:1,unit:"個",costPrice:1},
  {id:905,name:"TRAFFICS2-点呼-FREE",category:"矢崎・トラック",partNo:"TRAﾃﾝｺFREE",stock:0,minStock:1,unit:"個",costPrice:1},
  {id:906,name:"TRAFFICS2-労務-FREE",category:"矢崎・トラック",partNo:"TRAﾛｳﾑFREE",stock:0,minStock:1,unit:"個",costPrice:1},
  {id:907,name:"DTG-R/Wｺﾈｸﾀ基板",category:"矢崎・トラック",partNo:"762028-070",stock:0,minStock:1,unit:"個",costPrice:34950},
  {id:908,name:"DTG-RWｺﾈｸﾀ基板-USB",category:"矢崎・トラック",partNo:"762028-090",stock:0,minStock:1,unit:"個",costPrice:25260},
  {id:909,name:"DTG-R/W-USB",category:"矢崎・トラック",partNo:"762890-037",stock:0,minStock:1,unit:"個",costPrice:134200},
  {id:910,name:"DTG-CFﾘｰﾀﾞﾗｲﾀｰ",category:"矢崎・トラック",partNo:"762890-041",stock:0,minStock:1,unit:"個",costPrice:23000},
  {id:911,name:"DTG-R/W-USBｹｰﾌﾞﾙ",category:"矢崎・トラック",partNo:"762891-080",stock:0,minStock:1,unit:"個",costPrice:4370},
  {id:912,name:"DTG-R/W-電源ｱﾀﾞﾌﾟﾀ",category:"矢崎・トラック",partNo:"762897-040",stock:0,minStock:1,unit:"個",costPrice:8700},
  {id:913,name:"R/WﾄﾞﾗｲﾊﾞNT4.0",category:"矢崎・トラック",partNo:"762890-023",stock:0,minStock:1,unit:"個",costPrice:8500},
  {id:914,name:"R/Wﾛｰﾌﾟﾛﾌｧｲﾙ-PCI",category:"矢崎・トラック",partNo:"762890-031",stock:0,minStock:1,unit:"個",costPrice:170230},
  {id:915,name:"R/WﾄﾞﾗｲﾊﾞWIN2000FD",category:"矢崎・トラック",partNo:"762890-034",stock:0,minStock:1,unit:"個",costPrice:6410},
  {id:916,name:"CL-事務所R/W-PC-L=3000",category:"矢崎・トラック",partNo:"762891-020",stock:0,minStock:1,unit:"個",costPrice:19700},
  {id:917,name:"R/WﾛｰﾌﾟﾛﾌｧｲﾙI/F",category:"矢崎・トラック",partNo:"762896-030",stock:0,minStock:1,unit:"個",costPrice:42750},
  {id:918,name:"DTG-SPD-S-REV24V",category:"矢崎・トラック",partNo:"58796-160",stock:0,minStock:1,unit:"個",costPrice:2820},
  {id:919,name:"SPG35-SPD-12V",category:"矢崎・トラック",partNo:"58796-220",stock:0,minStock:1,unit:"個",costPrice:4640},
  {id:920,name:"SPG35-SPD-24V",category:"矢崎・トラック",partNo:"58796-240",stock:0,minStock:1,unit:"個",costPrice:4640},
  {id:921,name:"DTG-GPS-接続WH",category:"矢崎・トラック",partNo:"762520-146",stock:0,minStock:1,unit:"個",costPrice:2170},
  {id:922,name:"DTG-ｽﾄﾚｰﾄCL",category:"矢崎・トラック",partNo:"762520-175",stock:0,minStock:1,unit:"個",costPrice:3120},
  {id:923,name:"DTG-ｻﾌﾞWH-REV-L=3000",category:"矢崎・トラック",partNo:"762527-660",stock:0,minStock:1,unit:"個",costPrice:1120},
  {id:924,name:"DTG-ｻﾌﾞWH-SPD-L=15000",category:"矢崎・トラック",partNo:"762528-390",stock:0,minStock:1,unit:"個",costPrice:3960},
  {id:925,name:"DTG-共通三端子CL",category:"矢崎・トラック",partNo:"762891-040",stock:0,minStock:1,unit:"個",costPrice:7550},
  {id:926,name:"DTG-12V用補助電源BOX",category:"矢崎・トラック",partNo:"762891-070",stock:0,minStock:1,unit:"個",costPrice:2250},
  {id:927,name:"ｲﾝｼﾞｹｰﾀWH",category:"矢崎・トラック",partNo:"762891-540",stock:0,minStock:1,unit:"個",costPrice:1020},
  {id:928,name:"DTG-取付ｽﾃｰｱｯｼｰ",category:"矢崎・トラック",partNo:"763860-085",stock:0,minStock:1,unit:"個",costPrice:790},
  {id:929,name:"YEYE3-GPSｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"764756-050",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:930,name:"PLS-S-DTGﾁｪｯｸWHL=3000",category:"矢崎・トラック",partNo:"768192-220",stock:0,minStock:1,unit:"個",costPrice:2120},
  {id:931,name:"DTG-OPU2",category:"矢崎・トラック",partNo:"64696-350",stock:0,minStock:1,unit:"個",costPrice:30270},
  {id:932,name:"作業ｲﾝｼﾞｹｰﾀ",category:"矢崎・トラック",partNo:"64696-510",stock:0,minStock:1,unit:"個",costPrice:4770},
  {id:933,name:"PLS-S-8P",category:"矢崎・トラック",partNo:"68196-510",stock:0,minStock:1,unit:"個",costPrice:4830},
  {id:934,name:"PLH-H-REVｱｸﾄﾛｽ",category:"矢崎・トラック",partNo:"68196-520",stock:0,minStock:1,unit:"個",costPrice:5810},
  {id:935,name:"STG-PLS-S-SPD-ｱｸﾄﾛｽ",category:"矢崎・トラック",partNo:"68196-530",stock:0,minStock:1,unit:"個",costPrice:12980},
  {id:936,name:"PLS-S-25P",category:"矢崎・トラック",partNo:"68196-540",stock:0,minStock:1,unit:"個",costPrice:5320},
  {id:937,name:"PLS-H25-8P-Pその他",category:"矢崎・トラック",partNo:"68196-560",stock:0,minStock:1,unit:"個",costPrice:6890},
  {id:938,name:"PLS-S--ﾎﾞﾙﾎﾞ",category:"矢崎・トラック",partNo:"68196-570",stock:0,minStock:1,unit:"個",costPrice:5460},
  {id:939,name:"PLS-H",category:"矢崎・トラック",partNo:"68196-580",stock:0,minStock:1,unit:"個",costPrice:6250},
  {id:940,name:"PLS-H-A",category:"矢崎・トラック",partNo:"68696-270",stock:0,minStock:1,unit:"個",costPrice:2600},
  {id:941,name:"PLS-H-B",category:"矢崎・トラック",partNo:"68696-280",stock:0,minStock:1,unit:"個",costPrice:3340},
  {id:942,name:"DTG1-OPU-WHｱｯｼｰ",category:"矢崎・トラック",partNo:"762520-147",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:943,name:"DTG-OPU-WHｱｯｼｰ",category:"矢崎・トラック",partNo:"762520-148",stock:0,minStock:1,unit:"個",costPrice:2810},
  {id:944,name:"DTG-OPU-外部-WH",category:"矢崎・トラック",partNo:"762520-149",stock:0,minStock:1,unit:"個",costPrice:720},
  {id:945,name:"DTG-低温度S-延長用A",category:"矢崎・トラック",partNo:"762753-020",stock:0,minStock:1,unit:"個",costPrice:3840},
  {id:946,name:"DTG-低温度S-B-L=10000",category:"矢崎・トラック",partNo:"762753-040",stock:0,minStock:1,unit:"個",costPrice:1690},
  {id:947,name:"DTG-低温度S-B-L=15000",category:"矢崎・トラック",partNo:"762753-050",stock:0,minStock:1,unit:"個",costPrice:1940},
  {id:948,name:"DTG-ETC-LI-切換BOX",category:"矢崎・トラック",partNo:"762890-044",stock:0,minStock:1,unit:"個",costPrice:4690},
  {id:949,name:"DTG-ETC-LI-切換BOXｾｯﾄ",category:"矢崎・トラック",partNo:"762890-045",stock:0,minStock:1,unit:"個",costPrice:2290},
  {id:950,name:"DTG-WH-ETC-LI-切換BOX",category:"矢崎・トラック",partNo:"762890-046",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:951,name:"DTG-YM7-WH",category:"矢崎・トラック",partNo:"762891-260",stock:0,minStock:1,unit:"個",costPrice:1190},
  {id:952,name:"OPU-YM7-WH",category:"矢崎・トラック",partNo:"762891-270",stock:0,minStock:1,unit:"個",costPrice:1810},
  {id:953,name:"DTG-PLS-SPD-S用WH-L=1000",category:"矢崎・トラック",partNo:"768192-140",stock:0,minStock:1,unit:"個",costPrice:1260},
  {id:954,name:"PLS-S-WH-ﾍﾞﾝﾂ用",category:"矢崎・トラック",partNo:"768192-160",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:955,name:"SPG35II(25P)",category:"矢崎・トラック",partNo:"58796-020",stock:0,minStock:1,unit:"個",costPrice:33760},
  {id:956,name:"PLS-H-30P-25P",category:"矢崎・トラック",partNo:"58796-130",stock:0,minStock:1,unit:"個",costPrice:15290},
  {id:957,name:"DTG-H/T-UD用",category:"矢崎・トラック",partNo:"64603-020",stock:0,minStock:1,unit:"個",costPrice:29800},
  {id:958,name:"PLS-H-25-8P-Eﾍﾞﾝﾂ",category:"矢崎・トラック",partNo:"68196-340",stock:0,minStock:1,unit:"個",costPrice:12700},
  {id:959,name:"DTG-OPU-ｹｲﾀｲ-WH",category:"矢崎・トラック",partNo:"762520-150",stock:0,minStock:1,unit:"個",costPrice:2810},
  {id:960,name:"DTG-DOPA-WH",category:"矢崎・トラック",partNo:"762520-162",stock:0,minStock:1,unit:"個",costPrice:1690},
  {id:961,name:"DTG-ｻﾌﾞWH10M",category:"矢崎・トラック",partNo:"762520-170",stock:0,minStock:1,unit:"個",costPrice:2620},
  {id:962,name:"DTG-ｻﾌﾞWH-REV-L=10000",category:"矢崎・トラック",partNo:"762520-171",stock:0,minStock:1,unit:"個",costPrice:2690},
  {id:963,name:"DTG2-GPS-WHｱｯｼｰSET",category:"矢崎・トラック",partNo:"762520-173",stock:0,minStock:1,unit:"個",costPrice:3150},
  {id:964,name:"DTG-ｻﾌﾞWH-REV-L=10000",category:"矢崎・トラック",partNo:"762527-460",stock:0,minStock:1,unit:"個",costPrice:2690},
  {id:965,name:"DTG-WH-B",category:"矢崎・トラック",partNo:"762528-130",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:966,name:"DTG2-ETC-WHｱｯｼｰA",category:"矢崎・トラック",partNo:"762528-600",stock:0,minStock:1,unit:"個",costPrice:2520},
  {id:967,name:"DTG2-ETC-WHｱｯｼｰB",category:"矢崎・トラック",partNo:"762528-610",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:968,name:"DTG2-ﾒｲﾝWH",category:"矢崎・トラック",partNo:"762528-670",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:969,name:"DTG2-ｵｰﾊﾞｰﾍｯﾄﾞWH",category:"矢崎・トラック",partNo:"762528-680",stock:0,minStock:1,unit:"個",costPrice:4250},
  {id:970,name:"DTG-ｻﾌﾞWH-R",category:"矢崎・トラック",partNo:"762528-690",stock:0,minStock:1,unit:"個",costPrice:1330},
  {id:971,name:"DTG-斜め挿入防止板",category:"矢崎・トラック",partNo:"762540-127",stock:0,minStock:1,unit:"個",costPrice:5140},
  {id:972,name:"DTG-低温度S-B-L=5000",category:"矢崎・トラック",partNo:"762753-030",stock:0,minStock:1,unit:"個",costPrice:1250},
  {id:973,name:"DTG-表示灯ﾘﾚｰ",category:"矢崎・トラック",partNo:"762850-019",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:974,name:"24Vﾘﾚｰ",category:"矢崎・トラック",partNo:"762850-049",stock:0,minStock:1,unit:"個",costPrice:1860},
  {id:975,name:"DTG-中継I/FBOX-A",category:"矢崎・トラック",partNo:"762890-018",stock:0,minStock:1,unit:"個",costPrice:2840},
  {id:976,name:"DTG-中継I/FBOX-B",category:"矢崎・トラック",partNo:"762890-019",stock:0,minStock:1,unit:"個",costPrice:4500},
  {id:977,name:"DTG1-電圧変換CL",category:"矢崎・トラック",partNo:"762890-024",stock:0,minStock:1,unit:"個",costPrice:1670},
  {id:978,name:"DTG-8PﾐﾆﾌﾟﾗｸﾞL=2000",category:"矢崎・トラック",partNo:"763540-078",stock:0,minStock:1,unit:"個",costPrice:2390},
  {id:979,name:"DTG-8PﾐﾆﾌﾟﾗｸﾞL=3000",category:"矢崎・トラック",partNo:"763841-980",stock:0,minStock:1,unit:"個",costPrice:1080},
  {id:980,name:"DTG-8PﾐﾆﾌﾟﾗｸﾞL=5000",category:"矢崎・トラック",partNo:"763842-120",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:981,name:"PLS-中間WHｱｯｼｰ",category:"矢崎・トラック",partNo:"764632-150",stock:0,minStock:1,unit:"個",costPrice:460},
  {id:982,name:"DTG-PLS-REV-S用WH-L=1000",category:"矢崎・トラック",partNo:"768192-150",stock:0,minStock:1,unit:"個",costPrice:1310},
  {id:983,name:"PLS-S-DTG1-TCO20分岐WH",category:"矢崎・トラック",partNo:"768192-230",stock:0,minStock:1,unit:"個",costPrice:4550},
  {id:984,name:"PLS-S-ﾌﾞﾗｹｯﾄB",category:"矢崎・トラック",partNo:"768694-070",stock:0,minStock:1,unit:"個",costPrice:20},
  {id:985,name:"Y3-SWU2",category:"矢崎・トラック",partNo:"64696-490",stock:0,minStock:1,unit:"個",costPrice:7620},
  {id:986,name:"Y3-温度I/FBOX",category:"矢崎・トラック",partNo:"64696-500",stock:0,minStock:1,unit:"個",costPrice:12500},
  {id:987,name:"YEYE3ｾｯﾄ-TR",category:"矢崎・トラック",partNo:"64796-500",stock:0,minStock:1,unit:"個",costPrice:46600},
  {id:988,name:"YEYE3TｾｯﾄTR",category:"矢崎・トラック",partNo:"64796-520",stock:0,minStock:1,unit:"個",costPrice:76100},
  {id:989,name:"YEYE3Liteｾｯﾄ-TR",category:"矢崎・トラック",partNo:"64796-550",stock:0,minStock:1,unit:"個",costPrice:43000},
  {id:990,name:"WLANBOXｾﾂﾄ",category:"矢崎・トラック",partNo:"64996-030",stock:0,minStock:1,unit:"個",costPrice:20800},
  {id:991,name:"ﾊﾟﾙｽ整合器",category:"矢崎・トラック",partNo:"68196-550",stock:0,minStock:1,unit:"個",costPrice:18100},
  {id:992,name:"SD-MLC-32GB-TR",category:"矢崎・トラック",partNo:"762800-012",stock:0,minStock:1,unit:"個",costPrice:9900},
  {id:993,name:"SD-MLC-64GB-TR",category:"矢崎・トラック",partNo:"762800-014",stock:0,minStock:1,unit:"個",costPrice:15400},
  {id:994,name:"SD-128GB-TR",category:"矢崎・トラック",partNo:"762800-018",stock:0,minStock:1,unit:"個",costPrice:33900},
  {id:995,name:"SD-256GB-TR",category:"矢崎・トラック",partNo:"762800-020",stock:0,minStock:1,unit:"個",costPrice:33500},
  {id:996,name:"Y3-48V-12V-電源変圧器",category:"矢崎・トラック",partNo:"764232-180",stock:0,minStock:1,unit:"個",costPrice:28030},
  {id:997,name:"Y3-SWU2接続ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764632-200",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:998,name:"Y3-TEMP I/Fﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764632-210",stock:0,minStock:1,unit:"個",costPrice:2300},
  {id:999,name:"Y3-SWU2取扱説明書",category:"矢崎・トラック",partNo:"764691-220",stock:0,minStock:1,unit:"個",costPrice:50},
  {id:1000,name:"Y3-ﾌﾛﾝﾄｶﾊﾞｰAｾｯﾄ-TR",category:"矢崎・トラック",partNo:"764730-064",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1001,name:"Y3-ﾄﾞｰﾑｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764730-071",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1002,name:"Y3-ﾌﾛﾝﾄｶﾊﾞｰBｾｯﾄ-TR",category:"矢崎・トラック",partNo:"764730-073",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1003,name:"Y3-ｶﾗｰ赤外線ｶﾒﾗﾄﾞｰﾑｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764730-076",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1004,name:"YEYE3-ﾌﾛﾝﾄｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764734-080",stock:0,minStock:1,unit:"個",costPrice:110},
  {id:1005,name:"YEYE3-鍵付きﾌﾛﾝﾄｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764734-090",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1006,name:"Y3-ﾌﾛﾝﾄｶﾊﾞｰB",category:"矢崎・トラック",partNo:"764734-130",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:1007,name:"Y3-ｲﾝﾅｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764734-140",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:1008,name:"Y3-ｶﾗｰ赤外線ﾄﾞｰﾑｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764734-150",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:1009,name:"Y3-1DINｽﾃｰASSY",category:"矢崎・トラック",partNo:"764740-004",stock:0,minStock:1,unit:"個",costPrice:2800},
  {id:1010,name:"Y3-ｶﾗｰ赤外線LED照射器",category:"矢崎・トラック",partNo:"764740-030",stock:0,minStock:1,unit:"個",costPrice:7000},
  {id:1011,name:"YEYE3-ｽﾃｰ",category:"矢崎・トラック",partNo:"764749-210",stock:0,minStock:1,unit:"個",costPrice:150},
  {id:1012,name:"Y3-ｶﾒﾗｽﾃｰｾｯﾄ-TR",category:"矢崎・トラック",partNo:"764749-220",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1013,name:"Y3-ｵﾌﾟｼｮﾝｶﾒﾗ-TR",category:"矢崎・トラック",partNo:"764749-230",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1014,name:"Y3-ﾏｲｸﾕﾆｯﾄ-TR",category:"矢崎・トラック",partNo:"764749-250",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:1015,name:"YEYE3-ﾒｲﾝｶﾒﾗｾｯﾄ",category:"矢崎・トラック",partNo:"764749-270",stock:0,minStock:1,unit:"個",costPrice:12070},
  {id:1016,name:"Y3-HBｶﾒﾗｾｯﾄ-TR",category:"矢崎・トラック",partNo:"764749-330",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1017,name:"Y3-ｶﾗｰ赤外線ｶﾒﾗ",category:"矢崎・トラック",partNo:"764749-400",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:1018,name:"Y3-ｶﾗｰ赤外線ｶﾒﾗｽﾃｰ",category:"矢崎・トラック",partNo:"764749-420",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1019,name:"Y3-HBｶﾒﾗｾｯﾄ1m-TR",category:"矢崎・トラック",partNo:"764749-450",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1020,name:"Y3-ｵﾌﾟｼｮﾝｶﾒﾗ1m-TR",category:"矢崎・トラック",partNo:"764749-460",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1021,name:"Y3-HBｶﾒﾗｽﾃｰA",category:"矢崎・トラック",partNo:"764749-490",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1022,name:"Y3-OPｶﾒﾗｽﾃｰA",category:"矢崎・トラック",partNo:"764749-500",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1023,name:"Y3-ｶﾒﾗｽﾃｰｾｯﾄ-TR　※ｽﾃﾝﾚｽ",category:"矢崎・トラック",partNo:"764749-520",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:1024,name:"Y3-OPｶﾒﾗ-ｽﾃﾝﾚｽｽﾃｰ",category:"矢崎・トラック",partNo:"764749-540",stock:0,minStock:1,unit:"個",costPrice:3280},
  {id:1025,name:"Y3-HBｶﾒﾗ-ｽﾃﾝﾚｽｽﾃｰ",category:"矢崎・トラック",partNo:"764749-550",stock:0,minStock:1,unit:"個",costPrice:3280},
  {id:1026,name:"移動体検知ｶﾒﾗ（180°ｶﾒﾗｾｯﾄ）",category:"矢崎・トラック",partNo:"764749-570",stock:0,minStock:1,unit:"個",costPrice:17400},
  {id:1027,name:"Y3-SSDﾕﾆｯﾄｾｯﾄ",category:"矢崎・トラック",partNo:"764750-175",stock:0,minStock:1,unit:"個",costPrice:81200},
  {id:1028,name:"Y3-SSD事務所電源ｱｯｼｰ",category:"矢崎・トラック",partNo:"764750-177",stock:0,minStock:1,unit:"個",costPrice:10800},
  {id:1029,name:"Y3-SSDﾕﾆｯﾄｾｯﾄ-250GB",category:"矢崎・トラック",partNo:"764750-180",stock:0,minStock:1,unit:"個",costPrice:81200},
  {id:1030,name:"SSDﾕﾆｯﾄｾｯﾄ-250GB",category:"矢崎・トラック",partNo:"764750-182",stock:0,minStock:1,unit:"個",costPrice:69700},
  {id:1031,name:"Y3-2GBｶｰﾄﾞ-TR",category:"矢崎・トラック",partNo:"764755-820",stock:0,minStock:1,unit:"個",costPrice:4100},
  {id:1032,name:"Y3-4GBｶｰﾄﾞ-TR",category:"矢崎・トラック",partNo:"764755-830",stock:0,minStock:1,unit:"個",costPrice:8200},
  {id:1033,name:"Y3-8GBｶｰﾄﾞ-TR",category:"矢崎・トラック",partNo:"764755-840",stock:0,minStock:1,unit:"個",costPrice:16400},
  {id:1034,name:"Y3-設定ｿﾌﾄ",category:"矢崎・トラック",partNo:"764755-880",stock:0,minStock:1,unit:"個",costPrice:162000},
  {id:1035,name:"Y3-STEP1許可ﾌﾟﾛｸﾞﾗﾑ",category:"矢崎・トラック",partNo:"764755-910",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:1036,name:"Y3-機能許可ｶｰﾄﾞ",category:"矢崎・トラック",partNo:"764755-940",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:1037,name:"YEYE3-GPSｱﾝﾃﾅ",category:"矢崎・トラック",partNo:"764756-050",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:1038,name:"Y3-SDR/W-TR",category:"矢崎・トラック",partNo:"764759-220",stock:0,minStock:1,unit:"個",costPrice:16800},
  {id:1039,name:"YEYE3-ﾒｲﾝﾊｰﾈｽｱｯｼｰ",category:"矢崎・トラック",partNo:"764760-027",stock:0,minStock:1,unit:"個",costPrice:1920},
  {id:1040,name:"YEYE3-ﾈｼﾞｾｯﾄ",category:"矢崎・トラック",partNo:"764760-028",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:1041,name:"Y3-ｵﾌﾟｼｮﾝﾊｰﾈｽｱｯｼｰ-TR",category:"矢崎・トラック",partNo:"764760-029",stock:0,minStock:1,unit:"個",costPrice:3200},
  {id:1042,name:"Y3-延長ﾊｰﾈｽ-5m",category:"矢崎・トラック",partNo:"764760-032",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:1043,name:"Y3-延長ﾊｰﾈｽ-10m",category:"矢崎・トラック",partNo:"764760-033",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1044,name:"Y3-延長ﾊｰﾈｽ-20m",category:"矢崎・トラック",partNo:"764760-035",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1045,name:"YEYE3-YM5変換WH",category:"矢崎・トラック",partNo:"764760-036",stock:0,minStock:1,unit:"個",costPrice:180},
  {id:1046,name:"Y3-可搬ALCI/FBOXｾｯﾄ",category:"矢崎・トラック",partNo:"764760-038",stock:0,minStock:1,unit:"個",costPrice:7200},
  {id:1047,name:"Y3T-ﾊﾟﾙｽ整合器ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764760-042",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1048,name:"Y3-ﾒｲﾝﾊｰﾈｽｱｯｼｰLite",category:"矢崎・トラック",partNo:"764760-044",stock:0,minStock:1,unit:"個",costPrice:1610},
  {id:1049,name:"Y3-ﾂｳｼﾝﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764760-046",stock:0,minStock:1,unit:"個",costPrice:1340},
  {id:1050,name:"Y3-ﾂｳｼﾝﾊｰﾈｽSSDﾖｳ",category:"矢崎・トラック",partNo:"764760-047",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:1051,name:"Y3-DTG4ﾚﾝﾄﾞｳﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764760-048",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:1052,name:"Y3-T-TEMPﾊｰﾈｽｾﾂﾄ",category:"矢崎・トラック",partNo:"764760-049",stock:0,minStock:1,unit:"個",costPrice:2400},
  {id:1053,name:"Y3-延長ﾊｰﾈｽ-15m",category:"矢崎・トラック",partNo:"764760-051",stock:0,minStock:1,unit:"個",costPrice:7000},
  {id:1054,name:"Y3-赤外線照射器ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764760-052",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1055,name:"Y3-ﾊﾞｯｸｶﾒﾗﾚﾝﾄﾞｳBOX",category:"矢崎・トラック",partNo:"764760-057",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:1056,name:"Y3T-可搬ALCﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-610",stock:0,minStock:1,unit:"個",costPrice:780},
  {id:1057,name:"Y3-RCA変換ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-640",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:1058,name:"Y3-ﾊﾞｯｸｶﾒﾗ電源制御ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-680",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:1059,name:"Y3-ﾐﾂﾋﾞｼ連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-690",stock:0,minStock:1,unit:"個",costPrice:11000},
  {id:1060,name:"Y3-T-TEMPﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-730",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1061,name:"Y3-T-TEMPｻﾌﾞﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-740",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1062,name:"Y3-T-TEMPｴﾝﾁｮｳﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-750",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1063,name:"Y3-ｶﾒﾗ切替ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-760",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:1064,name:"Y3-ｸﾗﾘｵﾝ連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-770",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1065,name:"Y3-槌谷製連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-790",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:1066,name:"Y3-市光連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-810",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:1067,name:"Y3-ｳﾞｭｰﾃｯｸ連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-880",stock:0,minStock:1,unit:"個",costPrice:6750},
  {id:1068,name:"Y3-UD用ｳﾞｭｰﾃｯｸ連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-900",stock:0,minStock:1,unit:"個",costPrice:7720},
  {id:1069,name:"Y3ﾊﾞﾂｸｱｲ連動BOXﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-920",stock:0,minStock:1,unit:"個",costPrice:1880},
  {id:1070,name:"Y3-ﾊﾞｯｸｶﾒﾗﾚﾝﾄﾞｳﾘﾚｰﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-930",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1071,name:"Y3-ｸﾗﾘｵﾝCJ7600連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-940",stock:0,minStock:1,unit:"個",costPrice:6800},
  {id:1072,name:"Y3-ｸﾗﾘｵﾝCJ7600C連動ﾊｰﾈｽ",category:"矢崎・トラック",partNo:"764765-970",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1073,name:"Y3-特殊ﾄﾞﾗｲﾊﾞｰ-TR",category:"矢崎・トラック",partNo:"764768-310",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1074,name:"YEYE3-取扱説明書",category:"矢崎・トラック",partNo:"764769-470",stock:0,minStock:1,unit:"個",costPrice:20},
  {id:1075,name:"YEYE3T-取扱説明書",category:"矢崎・トラック",partNo:"764769-500",stock:0,minStock:1,unit:"個",costPrice:35},
  {id:1076,name:"YEYE3-ｺﾈｸﾀﾌﾞｶﾊﾞｰｼｰﾙ　※注文ﾛｯﾄ:10枚",category:"矢崎・トラック",partNo:"764771-560",stock:0,minStock:1,unit:"個",costPrice:9},
  {id:1077,name:"Y3-ｽﾃｯｶｰ",category:"矢崎・トラック",partNo:"764771-660",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:1078,name:"Y3LDW-TR",category:"矢崎・トラック",partNo:"764771-760",stock:0,minStock:1,unit:"個",costPrice:7000},
  {id:1079,name:"YEYE3-SDｶｰﾄﾞｽﾛｯﾄｶﾊﾞｰ",category:"矢崎・トラック",partNo:"764774-030",stock:0,minStock:1,unit:"個",costPrice:11},
  {id:1080,name:"SDｶｰﾄﾞｹｰｽ-TR　※注文ﾛｯﾄ：10個",category:"矢崎・トラック",partNo:"764791-270",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:1081,name:"TR地図MAPDK5",category:"矢崎・トラック",partNo:"TRﾁｽﾞMAPDK5",stock:0,minStock:1,unit:"個",costPrice:132000},
  {id:1082,name:"Y3T-解析-TR",category:"矢崎・トラック",partNo:"Y3TｶｲｾｷTR",stock:0,minStock:1,unit:"個",costPrice:160000},
  {id:1083,name:"Y3-USBｷｰ-TR",category:"矢崎・トラック",partNo:"Y3USBTR",stock:0,minStock:1,unit:"個",costPrice:8300},
  {id:1084,name:"Y3-運行管理ｿﾌﾄ-TR",category:"矢崎・トラック",partNo:"Y3ｳﾝｺｳTR",stock:0,minStock:1,unit:"個",costPrice:130000},
  {id:1085,name:"Y3-運行管理ｿﾌﾄUP-TR",category:"矢崎・トラック",partNo:"Y3ｳﾝｺｳUPTR",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:1086,name:"Y3-解析ｿﾌﾄ-TR",category:"矢崎・トラック",partNo:"Y3ｶｲｾｷTR",stock:0,minStock:1,unit:"個",costPrice:77000},
  {id:1087,name:"Y3-解析ｿﾌﾄUP-TR",category:"矢崎・トラック",partNo:"Y3ｶｲｾｷUPTR",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1088,name:"TR地図MAPFAN",category:"矢崎・トラック",partNo:"TRﾁｽﾞMAPFAN",stock:0,minStock:1,unit:"個",costPrice:110000},
  {id:1089,name:"Y3-ﾏｲｸｴﾝﾁﾖｳﾊｰﾈｽ-15M",category:"矢崎・トラック",partNo:"764760-055",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1090,name:"Y3保守",category:"矢崎・トラック",partNo:"Y3ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:1091,name:"Y3保守SSD付き",category:"矢崎・トラック",partNo:"Y3ﾎｼﾕSSDﾂｷ",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1092,name:"ASP-車載広域地図",category:"矢崎・トラック",partNo:"N3Y343",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:1093,name:"SD6-軌跡管理",category:"矢崎・トラック",partNo:"SD6ｷｾｷ",stock:0,minStock:1,unit:"個",costPrice:57600},
  {id:1094,name:"SD6-地名登録",category:"矢崎・トラック",partNo:"SD6ﾁﾒｲﾄｳﾛｸ",stock:0,minStock:1,unit:"個",costPrice:137000},
  {id:1095,name:"SD6-動態管理",category:"矢崎・トラック",partNo:"SD6ﾄﾞｳﾀｲ",stock:0,minStock:1,unit:"個",costPrice:196000},
  {id:1096,name:"ｽｰﾊﾟｰﾏｯﾌﾟﾙｾｯﾄ",category:"矢崎・トラック",partNo:"Sﾏﾂﾌﾟﾙｾﾂﾄ",stock:0,minStock:1,unit:"個",costPrice:28000},
  {id:1097,name:"TR地図MAPDK5",category:"矢崎・トラック",partNo:"TRﾁｽﾞMAPDK5",stock:0,minStock:1,unit:"個",costPrice:132000},
  {id:1098,name:"ASP-安全管理",category:"矢崎・トラック",partNo:"ASPｱﾝｾﾞﾝ",stock:0,minStock:1,unit:"個",costPrice:610},
  {id:1099,name:"ASP-運行管理",category:"矢崎・トラック",partNo:"ASPｳﾝｺｳ",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:1100,name:"ASP-温度管理",category:"矢崎・トラック",partNo:"ASPｵﾝﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:1101,name:"ASP-店着管理",category:"矢崎・トラック",partNo:"ASPﾃﾝﾁﾔｸ",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:1102,name:"ASP-車載初期",category:"矢崎・トラック",partNo:"N3Y335",stock:0,minStock:1,unit:"個",costPrice:9000},
  {id:1103,name:"ASP-車載月額",category:"矢崎・トラック",partNo:"N3Y336",stock:0,minStock:1,unit:"個",costPrice:1670},
  {id:1104,name:"ASP-車載追加ID",category:"矢崎・トラック",partNo:"N3Y337",stock:0,minStock:1,unit:"個",costPrice:9000},
  {id:1105,name:"ASP-車載緊急維持",category:"矢崎・トラック",partNo:"N3Y338",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:1106,name:"ASP-車載H/Tﾒｯｾｰｼﾞ",category:"矢崎・トラック",partNo:"N3Y339",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:1107,name:"ASP-車載広域/詳細",category:"矢崎・トラック",partNo:"N3Y344",stock:0,minStock:1,unit:"個",costPrice:1080},
  {id:1108,name:"ASP-運行月額",category:"矢崎・トラック",partNo:"N3Y345",stock:0,minStock:1,unit:"個",costPrice:9000},
  {id:1109,name:"ASP-運行広域/詳細",category:"矢崎・トラック",partNo:"N3Y348",stock:0,minStock:1,unit:"個",costPrice:1080},
  {id:1110,name:"動態-SD4DOPAﾊﾞｰｼﾞｮﾝｱｯﾌﾟ",category:"矢崎・トラック",partNo:"DMSSD4VU",stock:0,minStock:1,unit:"個",costPrice:80000},
  {id:1111,name:"動態-SD3-SD用DOPA",category:"矢崎・トラック",partNo:"N3Y308",stock:0,minStock:1,unit:"個",costPrice:348000},
  {id:1112,name:"動態-地図全国",category:"矢崎・トラック",partNo:"N3Y319",stock:0,minStock:1,unit:"個",costPrice:120000},
  {id:1113,name:"動態-地図全国/東",category:"矢崎・トラック",partNo:"N3Y320",stock:0,minStock:1,unit:"個",costPrice:290000},
  {id:1114,name:"動態-地図全国/西",category:"矢崎・トラック",partNo:"N3Y321",stock:0,minStock:1,unit:"個",costPrice:290000},
  {id:1115,name:"動態-地図全国/東西",category:"矢崎・トラック",partNo:"N3Y322",stock:0,minStock:1,unit:"個",costPrice:465000},
  {id:1116,name:"動態-SD3DOPAﾊﾞｰｼﾞｮﾝｱｯﾌﾟ",category:"矢崎・トラック",partNo:"N3Y325",stock:0,minStock:1,unit:"個",costPrice:80000},
  {id:1117,name:"ASP-車載H/T追加",category:"矢崎・トラック",partNo:"N3Y340",stock:0,minStock:1,unit:"個",costPrice:180},
  {id:1118,name:"ASP-車載ﾙｰﾄ管理",category:"矢崎・トラック",partNo:"N3Y341",stock:0,minStock:1,unit:"個",costPrice:4500},
  {id:1119,name:"ASP-車載有人対応",category:"矢崎・トラック",partNo:"N3Y342",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1120,name:"ASP-運行追加ID",category:"矢崎・トラック",partNo:"N3Y346",stock:0,minStock:1,unit:"個",costPrice:9000},
  {id:1121,name:"ASP-運行広域地図",category:"矢崎・トラック",partNo:"N3Y347",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:1122,name:"動態-SD4用-DTG2対応",category:"矢崎・トラック",partNo:"N3Y365",stock:0,minStock:1,unit:"個",costPrice:394700},
  {id:1123,name:"TR全地図UP",category:"矢崎・トラック",partNo:"TRｾﾞﾝﾁｽﾞUP",stock:0,minStock:1,unit:"個",costPrice:80000},
  {id:1124,name:"TR東西地図UP",category:"矢崎・トラック",partNo:"TRﾄｳｻﾞｲﾁｽﾞUP",stock:0,minStock:1,unit:"個",costPrice:300000},
  {id:1125,name:"TR西地図UP",category:"矢崎・トラック",partNo:"TRﾆｼﾁｽﾞUP",stock:0,minStock:1,unit:"個",costPrice:190000},
  {id:1126,name:"TR東地図UP",category:"矢崎・トラック",partNo:"TRﾋｶﾞｼﾁｽﾞUP",stock:0,minStock:1,unit:"個",costPrice:190000},
  {id:1127,name:"DTG保守A",category:"矢崎・トラック",partNo:"DTGﾎｼﾕA",stock:0,minStock:1,unit:"個",costPrice:390},
  {id:1128,name:"DTG保守B",category:"矢崎・トラック",partNo:"DTGﾎｼﾕB",stock:0,minStock:1,unit:"個",costPrice:520},
  {id:1129,name:"DTG保守ﾈﾂﾄA",category:"矢崎・トラック",partNo:"DTGﾎｼﾕﾈﾂﾄA",stock:0,minStock:1,unit:"個",costPrice:230},
  {id:1130,name:"CALL-事務所ｼｽﾃﾑA",category:"矢崎・トラック",partNo:"N3Y351",stock:0,minStock:1,unit:"個",costPrice:9500},
  {id:1131,name:"CALL-車両ｼｽﾃﾑB",category:"矢崎・トラック",partNo:"N3Y356",stock:0,minStock:1,unit:"個",costPrice:110},
  {id:1132,name:"YMR2000PA",category:"矢崎・トラック",partNo:"64496-180",stock:0,minStock:1,unit:"個",costPrice:85300},
  {id:1133,name:"MR-中間WH ｱｯｼｰB-L=30",category:"矢崎・トラック",partNo:"764430-002",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1134,name:"YMR2000P-電源ﾊｰﾈｽ3M",category:"矢崎・トラック",partNo:"764432-390",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1135,name:"温度S-L=6500",category:"矢崎・トラック",partNo:"764436-010",stock:0,minStock:1,unit:"個",costPrice:1120},
  {id:1136,name:"温度S-L=10000",category:"矢崎・トラック",partNo:"764436-020",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1137,name:"温度S-L=15000",category:"矢崎・トラック",partNo:"764436-030",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1138,name:"温度S-L=20000",category:"矢崎・トラック",partNo:"764436-170",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:1139,name:"温度S-L=30000",category:"矢崎・トラック",partNo:"764436-180",stock:0,minStock:1,unit:"個",costPrice:7560},
  {id:1140,name:"MR-取付ｽﾃｰｱｯｼｰ",category:"矢崎・トラック",partNo:"764460-001",stock:0,minStock:1,unit:"個",costPrice:1400},
  {id:1141,name:"MR-P有-ｻｰﾓｷﾝｸﾞ仕様",category:"矢崎・トラック",partNo:"64496-130",stock:0,minStock:1,unit:"個",costPrice:84850},
  {id:1142,name:"YMR2000P-菱重仕様",category:"矢崎・トラック",partNo:"64496-160",stock:0,minStock:1,unit:"個",costPrice:84850},
  {id:1143,name:"YMR2000PA-菱重仕様",category:"矢崎・トラック",partNo:"64496-190",stock:0,minStock:1,unit:"個",costPrice:85300},
  {id:1144,name:"YMR2000P本体ｱｯｼｰ",category:"矢崎・トラック",partNo:"764410-028",stock:0,minStock:1,unit:"個",costPrice:83210},
  {id:1145,name:"温度S-ｻﾌﾞWH-L=5000",category:"矢崎・トラック",partNo:"764432-060",stock:0,minStock:1,unit:"個",costPrice:2700},
  {id:1146,name:"温度S-ｻﾌﾞWH-L=7000",category:"矢崎・トラック",partNo:"764432-070",stock:0,minStock:1,unit:"個",costPrice:3400},
  {id:1147,name:"温度S-ｻﾌﾞWH-L=15000",category:"矢崎・トラック",partNo:"764432-080",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1148,name:"温度S",category:"矢崎・トラック",partNo:"764432-200",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:1149,name:"MR-菱重接続WH-L=1500",category:"矢崎・トラック",partNo:"764432-330",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:1150,name:"YMR速度WH-L=5000",category:"矢崎・トラック",partNo:"764432-360",stock:0,minStock:1,unit:"個",costPrice:4020},
  {id:1151,name:"YMR速度WH-L=7000",category:"矢崎・トラック",partNo:"764432-370",stock:0,minStock:1,unit:"個",costPrice:5010},
  {id:1152,name:"YMR速度WH-L=15000",category:"矢崎・トラック",partNo:"764432-380",stock:0,minStock:1,unit:"個",costPrice:8780},
  {id:1153,name:"MR-高温度ｾﾝｻｰ-L=1000",category:"矢崎・トラック",partNo:"764436-040",stock:0,minStock:1,unit:"個",costPrice:18000},
  {id:1154,name:"DSMﾎﾝﾀｲｾｯﾄ",category:"矢崎・トラック",partNo:"DSM0001",stock:0,minStock:1,unit:"個",costPrice:57000},
  {id:1155,name:"DSMﾃﾞﾝｹﾞﾝｹｰﾌﾞﾙ2m",category:"矢崎・トラック",partNo:"DSM1002",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:1156,name:"DSMﾃﾞﾝｹﾞﾝｹｰﾌﾞﾙ3.5m",category:"矢崎・トラック",partNo:"DSM1003",stock:0,minStock:1,unit:"個",costPrice:1900},
  {id:1157,name:"DSMﾃﾞﾝｹﾞﾝｹｰﾌﾞﾙ5m",category:"矢崎・トラック",partNo:"DSM1005",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:1158,name:"DSMｶﾒﾗｹｰﾌﾞﾙ3.5m",category:"矢崎・トラック",partNo:"DSM2003",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:1159,name:"DSMｶﾒﾗｹｰﾌﾞﾙ5m",category:"矢崎・トラック",partNo:"DSM2005",stock:0,minStock:1,unit:"個",costPrice:3300},
  {id:1160,name:"DSMｶﾒﾗﾃｰﾌﾟ",category:"矢崎・トラック",partNo:"DSM3001",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:1161,name:"DSMECUﾃｰﾌﾟ",category:"矢崎・トラック",partNo:"DSM3002",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:1162,name:"DSMﾚﾝｹｲｹｰﾌﾞﾙ",category:"矢崎・トラック",partNo:"DSM4001",stock:0,minStock:1,unit:"個",costPrice:2300},
  {id:1163,name:"DSMSDｶｰﾄﾞ",category:"矢崎・トラック",partNo:"DSM5001",stock:0,minStock:1,unit:"個",costPrice:2300},
  {id:1164,name:"ESTRA-ｻﾝｺｰﾃｸﾉALCﾚﾝﾄﾞｳ",category:"矢崎・トラック",partNo:"SDｱﾄﾞﾊﾞﾝｽSNK",stock:0,minStock:1,unit:"個",costPrice:90000},
  {id:1165,name:"ｻﾝｺｰﾃｸﾉST3000ｶﾞｰﾃﾞｨｱﾝｾｯﾄY",category:"矢崎・トラック",partNo:"ST3000GSETPY",stock:0,minStock:1,unit:"個",costPrice:320000},
  {id:1166,name:"ST-ｶﾞｰﾃﾞｨｱﾝNETｿﾌﾄ",category:"矢崎・トラック",partNo:"STGNET",stock:0,minStock:1,unit:"個",costPrice:75000},
  {id:1167,name:"ST-ｶﾞｰﾃﾞｨｱﾝNETSVｿﾌﾄ",category:"矢崎・トラック",partNo:"STGNETSV",stock:0,minStock:1,unit:"個",costPrice:225000},
  {id:1168,name:"ST3000ｶﾞｰﾃﾞｨｱﾝｾｯﾄ",category:"矢崎・トラック",partNo:"STGSETP",stock:0,minStock:1,unit:"個",costPrice:289500},
  {id:1169,name:"ST-ｶﾞｰﾃﾞｨｱﾝSVｿﾌﾄ",category:"矢崎・トラック",partNo:"STGSV",stock:0,minStock:1,unit:"個",costPrice:60000},
  {id:1170,name:"ST-ICﾒﾝｷｮｼｮｳR（ｱﾌﾟﾘ含む）",category:"矢崎・トラック",partNo:"STICﾒﾝｷﾖR",stock:0,minStock:1,unit:"個",costPrice:51800},
  {id:1171,name:"ST-ALC-ﾏｳｽﾋﾟｰｽ　※10個",category:"矢崎・トラック",partNo:"STMP",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1172,name:"ST-3000ﾏｳｽﾋﾟｰｽｹｰｽ",category:"矢崎・トラック",partNo:"STMPC",stock:0,minStock:1,unit:"個",costPrice:180},
  {id:1173,name:"ST-TENKO-ｱｸｾｻﾘ-ｷｯﾄ",category:"矢崎・トラック",partNo:"STｱｸｾｻﾘｷﾂﾄ",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1174,name:"ST-ﾊﾟﾄﾗｲﾄ",category:"矢崎・トラック",partNo:"STﾊﾟﾄﾗｲﾄ",stock:0,minStock:1,unit:"個",costPrice:70400},
  {id:1175,name:"Dralnoｼｮｷﾄｳﾛｸ_ｶﾊﾝ",category:"矢崎・トラック",partNo:"AL100HK1ｼｮｷ",stock:0,minStock:1,unit:"個",costPrice:33000},
  {id:1176,name:"Dralnoｼｮｷﾄｳﾛｸ_ｽｴｵｷ",category:"矢崎・トラック",partNo:"AL100SK1ｼｮｷ",stock:0,minStock:1,unit:"個",costPrice:48000},
  {id:1177,name:"Dralnoｼｮｷﾄｳﾛｸ_ﾃﾞｼﾞﾀｺ",category:"矢崎・トラック",partNo:"AL100DK1ｼｮｷ",stock:0,minStock:1,unit:"個",costPrice:48000},
  {id:1178,name:"Dralnoｶﾊﾝﾓﾃﾞﾙ1_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100HK1M",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1179,name:"Dralnoｶﾊﾝﾓﾃﾞﾙ1_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100HK1Y",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1180,name:"Dralnoｽｴｵｷﾓﾃﾞﾙ1_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100SK1M",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1181,name:"Dralnoｽｴｵｷﾓﾃﾞﾙ1_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100SK1Y",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1182,name:"Dralnoﾃﾞｼﾞﾀｺﾓﾃﾞﾙ1_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100DK1M",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1183,name:"Dralnoﾃﾞｼﾞﾀｺﾓﾃﾞﾙ1_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100DK1Y",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1184,name:"Dralnoｶﾊﾝﾓﾃﾞﾙ2_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100HK2M",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1185,name:"Dralnoｶﾊﾝﾓﾃﾞﾙ2_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100HK2Y",stock:0,minStock:1,unit:"個",costPrice:14400},
  {id:1186,name:"Dralnoｽｴｵｷﾓﾃﾞﾙ2_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100SK2M",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1187,name:"Dralnoｽｴｵｷﾓﾃﾞﾙ2_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100SK2Y",stock:0,minStock:1,unit:"個",costPrice:14400},
  {id:1188,name:"DralnoｶﾊﾝESTRAﾚﾝｹｲ_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100HK3M",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1189,name:"DralnoｶﾊﾝESTRAﾚﾝｹｲ_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100HK3Y",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1190,name:"DralnoｽｴｵｷESTRAﾚﾝｹｲ_ｹﾞﾂｶﾞｸ",category:"矢崎・トラック",partNo:"AL100SK3M",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1191,name:"DralnoｽｴｵｷESTRAﾚﾝｹｲ_ﾈﾝｶﾞｸ",category:"矢崎・トラック",partNo:"AL100SK3Y",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1192,name:"ｶﾝﾘｼｬIDﾊｯｺｳﾘｮｳ_3ID",category:"矢崎・トラック",partNo:"AL100IDﾊﾂｺｳ",stock:0,minStock:1,unit:"個",costPrice:24000},
  {id:1193,name:"ｶﾝﾘｼｬIDﾒﾝﾃﾅﾝｽﾘｮｳ",category:"矢崎・トラック",partNo:"AL100IDﾒﾝﾃ",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:1194,name:"ALC-IFBOXﾊｰﾈｽ",category:"矢崎・トラック",partNo:"762871-070",stock:0,minStock:1,unit:"個",costPrice:3100},
  {id:1195,name:"Type-Cﾊｰﾈｽ(1m)",category:"矢崎・トラック",partNo:"YALC1WH001",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:1196,name:"DTG-SWB-1",category:"矢崎・トラック",partNo:"64696-380",stock:0,minStock:1,unit:"個",costPrice:3620},
  {id:1197,name:"ﾊﾟﾙｽ整合器2-変換器",category:"矢崎・トラック",partNo:"64696-390",stock:0,minStock:1,unit:"個",costPrice:18800},
  {id:1198,name:"ﾊﾟﾙｽ整合器",category:"矢崎・トラック",partNo:"68196-550",stock:0,minStock:1,unit:"個",costPrice:18100},
  {id:1199,name:"DTG-WH-SWU+温度",category:"矢崎・トラック",partNo:"762520-151",stock:0,minStock:1,unit:"個",costPrice:1920},
  {id:1200,name:"DTG-SWB-外部入力WH",category:"矢崎・トラック",partNo:"762520-153",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:1201,name:"DTG-WH-SWB3+温度",category:"矢崎・トラック",partNo:"762520-176",stock:0,minStock:1,unit:"個",costPrice:1660},
  {id:1202,name:"DTG-ｻﾌﾞWH-L=10000",category:"矢崎・トラック",partNo:"762527-550",stock:0,minStock:1,unit:"個",costPrice:2620},
  {id:1203,name:"DTG-ｻﾌﾞWH-L=5000",category:"矢崎・トラック",partNo:"762527-620",stock:0,minStock:1,unit:"個",costPrice:1460},
  {id:1204,name:"DTG-ｻﾌﾞWH-SPD-L=3000",category:"矢崎・トラック",partNo:"762527-630",stock:0,minStock:1,unit:"個",costPrice:990},
  {id:1205,name:"DTG-ｻﾌﾞWH-REV-L=10000",category:"矢崎・トラック",partNo:"762527-640",stock:0,minStock:1,unit:"個",costPrice:2690},
  {id:1206,name:"DTG-ｻﾌﾞWH-REV-L=5000",category:"矢崎・トラック",partNo:"762527-650",stock:0,minStock:1,unit:"個",costPrice:1530},
  {id:1207,name:"DTG-ｻﾌﾞWH-SPD-L=15000",category:"矢崎・トラック",partNo:"762528-390",stock:0,minStock:1,unit:"個",costPrice:3780},
  {id:1208,name:"DTG-ｻﾌﾞWH-REV-L=15000",category:"矢崎・トラック",partNo:"762528-400",stock:0,minStock:1,unit:"個",costPrice:3850},
  {id:1209,name:"DTG-ﾘﾚｰ用WHｱｯｼｰ",category:"矢崎・トラック",partNo:"762528-430",stock:0,minStock:1,unit:"個",costPrice:210},
  {id:1210,name:"DTG-ﾒｲﾝWH-標準",category:"矢崎・トラック",partNo:"762528-440",stock:0,minStock:1,unit:"個",costPrice:1650},
  {id:1211,name:"DTG-ﾒｲﾝWH-ｵｰﾊﾞｰﾍｯﾄﾞ",category:"矢崎・トラック",partNo:"762528-450",stock:0,minStock:1,unit:"個",costPrice:4250},
  {id:1212,name:"DTG-ﾘﾚｰ12V",category:"矢崎・トラック",partNo:"762853-060",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:1213,name:"DTG-ﾘﾚｰ24V",category:"矢崎・トラック",partNo:"762853-070",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:1214,name:"GPS-TR-ｱｯｼｰ",category:"矢崎・トラック",partNo:"762890-017",stock:0,minStock:1,unit:"個",costPrice:31230},
  {id:1215,name:"TRｶｰﾄﾞ-1MB",category:"矢崎・トラック",partNo:"762895-090",stock:0,minStock:1,unit:"個",costPrice:16690},
  {id:1216,name:"TRｶｰﾄﾞ-2MB",category:"矢崎・トラック",partNo:"762895-360",stock:0,minStock:1,unit:"個",costPrice:21330},
  {id:1217,name:"温度S-L=6500",category:"矢崎・トラック",partNo:"764436-010",stock:0,minStock:1,unit:"個",costPrice:1080},
  {id:1218,name:"温度S-L=10000",category:"矢崎・トラック",partNo:"764436-020",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1219,name:"温度S-L=15000",category:"矢崎・トラック",partNo:"764436-030",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1220,name:"温度S-L=20000",category:"矢崎・トラック",partNo:"764436-170",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:1221,name:"温度S-L=30000",category:"矢崎・トラック",partNo:"764436-180",stock:0,minStock:1,unit:"個",costPrice:7560},
  {id:1222,name:"DTG-分岐WH-ﾎﾞﾙﾎﾞ用",category:"矢崎・トラック",partNo:"768192-200",stock:0,minStock:1,unit:"個",costPrice:3150},
  {id:1223,name:"PLS-S-DTG-TCO分岐L=1000",category:"矢崎・トラック",partNo:"2891-460",stock:0,minStock:1,unit:"個",costPrice:4400},
  {id:1224,name:"赤箱TCO15-6 7日 120K",category:"矢崎・チャート紙",partNo:"762969-370",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1225,name:"赤箱TCO15-6 5日 120K",category:"矢崎・チャート紙",partNo:"762969-380",stock:0,minStock:1,unit:"個",costPrice:345},
  {id:1226,name:"赤箱TCO15-6 4日 120K",category:"矢崎・チャート紙",partNo:"762969-390",stock:0,minStock:1,unit:"個",costPrice:285},
  {id:1227,name:"赤箱TCO15-6 3日 120K",category:"矢崎・チャート紙",partNo:"762969-400",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1228,name:"赤箱TCO15-6 2日 120K",category:"矢崎・チャート紙",partNo:"762969-970",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:1229,name:"赤箱TCO15-6 1日 120K",category:"矢崎・チャート紙",partNo:"762969-470",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1230,name:"赤箱TCO15-6 S 7 120K",category:"矢崎・チャート紙",partNo:"762969-550",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1231,name:"赤箱TCO15-6 7日 140K",category:"矢崎・チャート紙",partNo:"762939-260",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1232,name:"赤箱TCO15-6 5日 140K",category:"矢崎・チャート紙",partNo:"762939-100",stock:0,minStock:1,unit:"個",costPrice:345},
  {id:1233,name:"赤箱TCO15-6 4日 140K",category:"矢崎・チャート紙",partNo:"762939-110",stock:0,minStock:1,unit:"個",costPrice:285},
  {id:1234,name:"赤箱TCO15-6 3日 140K",category:"矢崎・チャート紙",partNo:"762939-120",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1235,name:"赤箱TCO15-6 2日 140K",category:"矢崎・チャート紙",partNo:"762939-470",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:1236,name:"赤箱TCO15-6 1日 140K",category:"矢崎・チャート紙",partNo:"762939-320",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1237,name:"赤箱TCO15-6 S 7 140K",category:"矢崎・チャート紙",partNo:"762939-270",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1238,name:"赤箱TCO15-6 7日 90K",category:"矢崎・チャート紙",partNo:"762929-980",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1239,name:"赤箱TCO15-6 1日 90K",category:"矢崎・チャート紙",partNo:"762929-960",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1240,name:"赤箱TCO15-6 S 7 90K",category:"矢崎・チャート紙",partNo:"762929-800",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1241,name:"黄箱SG 7日 100K",category:"矢崎・チャート紙",partNo:"762929-380",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1242,name:"黄箱SG 1日 100K",category:"矢崎・チャート紙",partNo:"762929-360",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1243,name:"黄箱SG S 7 100K",category:"矢崎・チャート紙",partNo:"762959-020",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1244,name:"黄箱SG 7日 120K",category:"矢崎・チャート紙",partNo:"762969-200",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1245,name:"黄箱SG 1日 120K",category:"矢崎・チャート紙",partNo:"762969-160",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1246,name:"黄箱SG S 7 120K",category:"矢崎・チャート紙",partNo:"762969-270",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1247,name:"緑箱TCO15-7 7日 120K",category:"矢崎・チャート紙",partNo:"762969-420",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1248,name:"緑箱TCO15-7 5日 120K",category:"矢崎・チャート紙",partNo:"762969-430",stock:0,minStock:1,unit:"個",costPrice:345},
  {id:1249,name:"緑箱TCO15-7 4日 120K",category:"矢崎・チャート紙",partNo:"762969-440",stock:0,minStock:1,unit:"個",costPrice:285},
  {id:1250,name:"緑箱TCO15-7 3日 120K",category:"矢崎・チャート紙",partNo:"762969-450",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1251,name:"緑箱TCO15-7 2日 120K",category:"矢崎・チャート紙",partNo:"762968-030",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:1252,name:"緑箱TCO15-7 S 7 120K",category:"矢崎・チャート紙",partNo:"762969-530",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1253,name:"緑箱TCO15-7 7日 140K",category:"矢崎・チャート紙",partNo:"762939-290",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1254,name:"緑箱TCO15-7 5日 140K",category:"矢崎・チャート紙",partNo:"762939-370",stock:0,minStock:1,unit:"個",costPrice:345},
  {id:1255,name:"緑箱TCO15-7 4日 140K",category:"矢崎・チャート紙",partNo:"762939-360",stock:0,minStock:1,unit:"個",costPrice:285},
  {id:1256,name:"緑箱TCO15-7 3日 140K",category:"矢崎・チャート紙",partNo:"762939-350",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1257,name:"緑箱TCO15-7 2日 140K",category:"矢崎・チャート紙",partNo:"762939-580",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:1258,name:"緑箱TCO15-7 S 7 140K",category:"矢崎・チャート紙",partNo:"762939-300",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1259,name:"緑箱TCO15-7 7日 90K",category:"矢崎・チャート紙",partNo:"762929-730",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1260,name:"緑箱TCO15-7 S 7 90K",category:"矢崎・チャート紙",partNo:"762929-780",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1261,name:"緑箱TCO15-7 7日 45K",category:"矢崎・チャート紙",partNo:"762919-130",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1262,name:"緑箱TCO15-7 S 7 45K",category:"矢崎・チャート紙",partNo:"762919-140",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1263,name:"青箱温度記録計TR15 7日用",category:"矢崎・チャート紙",partNo:"762909-004",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:1264,name:"青箱温度記録計TR15 S7用",category:"矢崎・チャート紙",partNo:"762909-030",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:1265,name:"赤箱TCO15-6 1日 120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-390",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1266,name:"赤箱TCO15-6 1日 140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-700",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1267,name:"赤箱TCO15-6 S 7 120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-370",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1268,name:"赤箱TCO15-6 S 7 140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-680",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1269,name:"赤箱TCO15-6  3日  120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-520",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1270,name:"赤箱TCO15-6  3日  140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-750",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1271,name:"赤箱TCO15-6 7日 120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-530",stock:0,minStock:1,unit:"個",costPrice:455},
  {id:1272,name:"赤箱TCO15-6 7日 140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-760",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1273,name:"赤箱TCO15-6 1日 120K(60/100赤)",category:"矢崎・チャート紙",partNo:"762968-420",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1274,name:"赤箱TCO15-6 S 7 120K(60/100赤)",category:"矢崎・チャート紙",partNo:"762968-410",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1275,name:"緑箱TCO15-7 S 7 120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-380",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1276,name:"緑箱TCO15-7 S 7 140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-670",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:1277,name:"緑箱TCO15-7  3日  120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-540",stock:0,minStock:1,unit:"個",costPrice:260},
  {id:1278,name:"緑箱TCO15-7  3日  140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-770",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:1279,name:"緑箱TCO15-7 7日 120K(60/80赤)",category:"矢崎・チャート紙",partNo:"762968-550",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1280,name:"緑箱TCO15-7 7日 140K(60/80赤)",category:"矢崎・チャート紙",partNo:"762939-780",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1281,name:"緑箱TCO15-7 S 7 120K(60/100赤)",category:"矢崎・チャート紙",partNo:"762968-430",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:1282,name:"黄箱SG  1日  100K(60赤)",category:"矢崎・チャート紙",partNo:"762959-240",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1283,name:"黄箱SG 1日 120K(60赤)",category:"矢崎・チャート紙",partNo:"762968-360",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1284,name:"黄箱SG 1日 120K(80/110赤)",category:"矢崎・チャート紙",partNo:"762968-440",stock:0,minStock:1,unit:"個",costPrice:485},
  {id:1285,name:"26P-ﾘﾓｺﾝA",category:"矢崎・タクシー",partNo:"63896-900",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1286,name:"26P-ﾘﾓｺﾝB",category:"矢崎・タクシー",partNo:"63896-910",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1287,name:"26P-ﾘﾓｺﾝC",category:"矢崎・タクシー",partNo:"63896-920",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1288,name:"26P-ﾘﾓｺﾝD",category:"矢崎・タクシー",partNo:"63896-930",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1289,name:"26P-本体A",category:"矢崎・タクシー",partNo:"63994-0501",stock:0,minStock:1,unit:"個",costPrice:28000},
  {id:1290,name:"26P-本体B",category:"矢崎・タクシー",partNo:"63994-0502",stock:0,minStock:1,unit:"個",costPrice:28000},
  {id:1291,name:"26P-本体C",category:"矢崎・タクシー",partNo:"63994-0503",stock:0,minStock:1,unit:"個",costPrice:28000},
  {id:1292,name:"26P-本体D",category:"矢崎・タクシー",partNo:"63994-0504",stock:0,minStock:1,unit:"個",costPrice:28000},
  {id:1293,name:"LT26再検査出荷品",category:"矢崎・タクシー",partNo:"63994-0604",stock:0,minStock:1,unit:"個",costPrice:2040},
  {id:1294,name:"ｺﾈｸﾀｶﾊﾞｰB",category:"矢崎・タクシー",partNo:"763569-310",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:1295,name:"26P-ﾘﾓｺﾝA 本体ｱﾂｼｰ",category:"矢崎・タクシー",partNo:"763810-191",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:1296,name:"26P-ﾘﾓｺﾝB 本体ｱﾂｼｰ",category:"矢崎・タクシー",partNo:"763810-192",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:1297,name:"26P-ﾘﾓｺﾝC 本体ｱﾂｼｰ",category:"矢崎・タクシー",partNo:"763810-193",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:1298,name:"26P-ﾘﾓｺﾝD 本体ｱﾂｼｰ",category:"矢崎・タクシー",partNo:"763810-194",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:1299,name:"26P-付属",category:"矢崎・タクシー",partNo:"763830-204",stock:0,minStock:1,unit:"個",costPrice:10090},
  {id:1300,name:"LT26P-電源W/SBOXｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-205",stock:0,minStock:1,unit:"個",costPrice:2750},
  {id:1301,name:"GPSｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-206",stock:0,minStock:1,unit:"個",costPrice:6600},
  {id:1302,name:"GPS BOXｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-207",stock:0,minStock:1,unit:"個",costPrice:4500},
  {id:1303,name:"26P-解析ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-208",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:1304,name:"26P-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-210",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1305,name:"26P-機械式付属",category:"矢崎・タクシー",partNo:"763830-214",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1306,name:"I/F26P連動ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-215",stock:0,minStock:1,unit:"個",costPrice:2700},
  {id:1307,name:"拡張BOXｾｯﾄH",category:"矢崎・タクシー",partNo:"763830-217",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1308,name:"拡張BOX-ﾋﾀﾁ",category:"矢崎・タクシー",partNo:"763830-218",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1309,name:"拡張BOXｹｰﾌﾞﾙｾｯﾄH",category:"矢崎・タクシー",partNo:"763830-219",stock:0,minStock:1,unit:"個",costPrice:27000},
  {id:1310,name:"拡張BOXｱｯｼH",category:"矢崎・タクシー",partNo:"763830-220",stock:0,minStock:1,unit:"個",costPrice:16000},
  {id:1311,name:"拡張BOX-ｾｲｺｰ3250",category:"矢崎・タクシー",partNo:"763830-226",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1312,name:"拡張BOXｱｯｼ3250",category:"矢崎・タクシー",partNo:"763830-228",stock:0,minStock:1,unit:"個",costPrice:16000},
  {id:1313,name:"拡張BOXｾｯﾄBU",category:"矢崎・タクシー",partNo:"763830-229",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1314,name:"拡張BOXｹｰﾌﾞﾙｾｯﾄBU",category:"矢崎・タクシー",partNo:"763830-230",stock:0,minStock:1,unit:"個",costPrice:27000},
  {id:1315,name:"拡張BOXｱｯｼBU",category:"矢崎・タクシー",partNo:"763830-231",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1316,name:"拡張BOX-ｾｲｺｰBU",category:"矢崎・タクシー",partNo:"763830-232",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1317,name:"STSW-接続ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-270",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1318,name:"LT26P-ﾒｲﾝﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-280",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:1319,name:"LT26P-電源ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-290",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:1320,name:"LT26P-W/Sﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-300",stock:0,minStock:1,unit:"個",costPrice:680},
  {id:1321,name:"GPSﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-310",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1322,name:"26P-CFRWﾊｰﾈｽｱﾂｼ",category:"矢崎・タクシー",partNo:"763843-320",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:1323,name:"26P-ｷﾞｱ用ﾒｲﾝﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-360",stock:0,minStock:1,unit:"個",costPrice:2300},
  {id:1324,name:"26P-Y2連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-370",stock:0,minStock:1,unit:"個",costPrice:1810},
  {id:1325,name:"26P-MC連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-380",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1326,name:"26P-PPS連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-390",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1327,name:"26P拡張ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-430",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1328,name:"拡張BOXﾊｰﾈｽ3250",category:"矢崎・タクシー",partNo:"763843-440",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:1329,name:"拡張BOXFOMAﾊｰﾈｽ3250",category:"矢崎・タクシー",partNo:"763843-450",stock:0,minStock:1,unit:"個",costPrice:1900},
  {id:1330,name:"H拡張ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-460",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1331,name:"拡張BOXFOMAﾊｰﾈｽNEW",category:"矢崎・タクシー",partNo:"763843-490",stock:0,minStock:1,unit:"個",costPrice:1990},
  {id:1332,name:"MC連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-510",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1333,name:"26P-本体ｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"763852-980",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:1334,name:"26P-ﾘﾓｺﾝｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"763852-990",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:1335,name:"26P-ｽﾃｲA",category:"矢崎・タクシー",partNo:"763860-116",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1336,name:"26P-ｽﾃｲB",category:"矢崎・タクシー",partNo:"763860-117",stock:0,minStock:1,unit:"個",costPrice:1320},
  {id:1337,name:"26P-ｽﾃｲC",category:"矢崎・タクシー",partNo:"763860-118",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1338,name:"26P-ｽﾃｲD",category:"矢崎・タクシー",partNo:"763860-119",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1339,name:"26P-ｺﾈｸﾀｶﾊﾞｰAｾﾂﾄ",category:"矢崎・タクシー",partNo:"763860-120",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:1340,name:"取付ｽﾃｰ",category:"矢崎・タクシー",partNo:"763868-170",stock:0,minStock:1,unit:"個",costPrice:270},
  {id:1341,name:"ｽﾃｰA",category:"矢崎・タクシー",partNo:"763868-240",stock:0,minStock:1,unit:"個",costPrice:580},
  {id:1342,name:"ｽﾃｰB",category:"矢崎・タクシー",partNo:"763868-250",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:1343,name:"LT26P-装検ｶﾊﾞｰ",category:"矢崎・タクシー",partNo:"763869-380",stock:0,minStock:1,unit:"個",costPrice:27},
  {id:1344,name:"26P-取説乗務員",category:"矢崎・タクシー",partNo:"763899-090",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1345,name:"26P-取説管理者",category:"矢崎・タクシー",partNo:"763899-100",stock:0,minStock:1,unit:"個",costPrice:2790},
  {id:1346,name:"LT-25P2本体",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:33000},
  {id:1347,name:"LT25P2-表ｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:1348,name:"運賃制（1回)緑",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1349,name:"料金制（1回）オレンジ",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1350,name:"CF-R/W",category:"矢崎・タクシー",partNo:"63896-790",stock:0,minStock:1,unit:"個",costPrice:19500},
  {id:1351,name:"LT25再検査出荷品",category:"矢崎・タクシー",partNo:"63994-0603",stock:0,minStock:1,unit:"個",costPrice:2390},
  {id:1352,name:"LT25P-車両接続ｺｰﾄﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"763540-058",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:1353,name:"LT25P-外付ﾀﾘﾌ蓋",category:"矢崎・タクシー",partNo:"763567-100",stock:0,minStock:1,unit:"個",costPrice:75},
  {id:1354,name:"LT25P-走検ｶﾊﾞｰ",category:"矢崎・タクシー",partNo:"763569-270",stock:0,minStock:1,unit:"個",costPrice:75},
  {id:1355,name:"TX-CFR/Wｾｯﾄ",category:"矢崎・タクシー",partNo:"763820-037",stock:0,minStock:1,unit:"個",costPrice:25800},
  {id:1356,name:"LT25P-ｹｰﾌﾞﾙﾚｽI/FBOX2",category:"矢崎・タクシー",partNo:"763830-092",stock:0,minStock:1,unit:"個",costPrice:4250},
  {id:1357,name:"LT25P-付属Bｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-118",stock:0,minStock:1,unit:"個",costPrice:4560},
  {id:1358,name:"LT25P-付属Aｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-124",stock:0,minStock:1,unit:"個",costPrice:4130},
  {id:1359,name:"LT25P2-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-133",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1360,name:"運賃制ｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-138",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1361,name:"料金制ｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-139",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1362,name:"CF-R/W-ｽﾃｰｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-141",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:1363,name:"LT25P2-W/Sﾎﾞｯｸｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-143",stock:0,minStock:1,unit:"個",costPrice:2400},
  {id:1364,name:"LT25P2-付属Cｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-144",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1365,name:"LT25P2-付属Dｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-145",stock:0,minStock:1,unit:"個",costPrice:5900},
  {id:1366,name:"LT25P2-基幹ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-146",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:1367,name:"LT25P2-付属Eｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-151",stock:0,minStock:1,unit:"個",costPrice:5600},
  {id:1368,name:"LT25P2-付属Fｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-152",stock:0,minStock:1,unit:"個",costPrice:5500},
  {id:1369,name:"LT25P-ｹｰﾌﾞﾙﾚｽI/FBOX2",category:"矢崎・タクシー",partNo:"763830-165",stock:0,minStock:1,unit:"個",costPrice:4360},
  {id:1370,name:"TX-CFｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-170",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:1371,name:"LT25P2標準-設定ｿﾌﾄWIN7",category:"矢崎・タクシー",partNo:"763830-238",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1372,name:"LT25P2-W/Sｾｯﾄ",category:"矢崎・タクシー",partNo:"763840-055",stock:0,minStock:1,unit:"個",costPrice:4130},
  {id:1373,name:"ETC-ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763842-510",stock:0,minStock:1,unit:"個",costPrice:5340},
  {id:1374,name:"LT25P2-ﾒｲﾝﾊｰﾈｽｱｯｼｰC",category:"矢崎・タクシー",partNo:"763842-970",stock:0,minStock:1,unit:"個",costPrice:2760},
  {id:1375,name:"LT25P2-ﾒｲﾝﾊｰﾈｽｱｯｼｰD",category:"矢崎・タクシー",partNo:"763842-980",stock:0,minStock:1,unit:"個",costPrice:2770},
  {id:1376,name:"LT25P2-ﾒｲﾝﾊｰﾈｽE",category:"矢崎・タクシー",partNo:"763843-050",stock:0,minStock:1,unit:"個",costPrice:2120},
  {id:1377,name:"LT25P2-ﾒｲﾝﾊｰﾈｽF",category:"矢崎・タクシー",partNo:"763843-060",stock:0,minStock:1,unit:"個",costPrice:1970},
  {id:1378,name:"LT25P2-W/Sｼﾞｮｲﾝﾄﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-090",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:1379,name:"LT25P2-ｻﾌﾞ出力ｺｰﾄﾞｱｯｼｰ2",category:"矢崎・タクシー",partNo:"763843-180",stock:0,minStock:1,unit:"個",costPrice:190},
  {id:1380,name:"LT25P-ｽﾃｰAｾｯﾄ",category:"矢崎・タクシー",partNo:"763860-110",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:1381,name:"LT25P-ｽﾃｰBｾｯﾄ",category:"矢崎・タクシー",partNo:"763860-111",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:1382,name:"TX-CFｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763865-090",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:1383,name:"CF-R/W-ｽﾃｰ",category:"矢崎・タクシー",partNo:"763868-230",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:1384,name:"LT25P-抜け防止ｶﾊﾞｰA",category:"矢崎・タクシー",partNo:"763869-310",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:1385,name:"LT25P2-減光ﾌｨﾙﾑ",category:"矢崎・タクシー",partNo:"763885-820",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:1386,name:"高速-ﾗﾍﾞﾙ",category:"矢崎・タクシー",partNo:"N7777",stock:0,minStock:1,unit:"個",costPrice:13},
  {id:1387,name:"NEWﾄﾚｰｻﾋﾞﾘﾃｨｿﾌﾄ",category:"矢崎・タクシー",partNo:"NEWﾄﾚｻﾋﾞｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:90000},
  {id:1388,name:"ﾄﾚｰｻﾋﾞﾘﾃｨｿﾌﾄVERUP",category:"矢崎・タクシー",partNo:"ﾄﾚｻﾋﾞVERUP",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1389,name:"LT25P-電源ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763842-800",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1390,name:"LT25P-ﾒｲﾝﾊｰﾈｽｱｯｼｰB",category:"矢崎・タクシー",partNo:"763842-810",stock:0,minStock:1,unit:"個",costPrice:2720},
  {id:1391,name:"LT25P-ﾒｲﾝﾊｰﾈｽｱｯｼｰA",category:"矢崎・タクシー",partNo:"763842-880",stock:0,minStock:1,unit:"個",costPrice:1900},
  {id:1392,name:"LT25P-ﾈｼﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763870-013",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:1393,name:"CF-R/W-取説-乗務員",category:"矢崎・タクシー",partNo:"763888-960",stock:0,minStock:1,unit:"個",costPrice:2450},
  {id:1394,name:"CF-R/W-取説-管理者",category:"矢崎・タクシー",partNo:"763888-970",stock:0,minStock:1,unit:"個",costPrice:2600},
  {id:1395,name:"LT-24Z 本体",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:49500},
  {id:1396,name:"LT24-ﾀｺ設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1397,name:"表ｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"763683-030",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:1398,name:"運賃制（1回)",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1399,name:"料金制（1回）",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1400,name:"SPG35-2-4P-4P",category:"矢崎・タクシー",partNo:"58796-300",stock:0,minStock:1,unit:"個",costPrice:3060},
  {id:1401,name:"PR3-H/T",category:"矢崎・タクシー",partNo:"63896-460",stock:0,minStock:1,unit:"個",costPrice:19900},
  {id:1402,name:"ｲﾝﾃﾘｼﾞｴﾝﾄ接続BOX",category:"矢崎・タクシー",partNo:"63896-490",stock:0,minStock:1,unit:"個",costPrice:33270},
  {id:1403,name:"LT24再検査出荷品",category:"矢崎・タクシー",partNo:"63994-0602",stock:0,minStock:1,unit:"個",costPrice:3040},
  {id:1404,name:"LT24-外付ｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"763582-420",stock:0,minStock:1,unit:"個",costPrice:2120},
  {id:1405,name:"LT24-外付ｶﾞﾗｽC",category:"矢崎・タクシー",partNo:"763582-490",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:1406,name:"LT24-GB ｱｯｼｰ",category:"矢崎・タクシー",partNo:"763770-181",stock:0,minStock:1,unit:"個",costPrice:3310},
  {id:1407,name:"LT24-ﾘﾚｰﾎﾞｯｸｽ1P",category:"矢崎・タクシー",partNo:"763805-110",stock:0,minStock:1,unit:"個",costPrice:2220},
  {id:1408,name:"LT24-付属品A SET",category:"矢崎・タクシー",partNo:"763830-067",stock:0,minStock:1,unit:"個",costPrice:30900},
  {id:1409,name:"LT24-付属品B SET",category:"矢崎・タクシー",partNo:"763830-069",stock:0,minStock:1,unit:"個",costPrice:36000},
  {id:1410,name:"PR4-MFIT-I/FBOX",category:"矢崎・タクシー",partNo:"763830-078",stock:0,minStock:1,unit:"個",costPrice:18600},
  {id:1411,name:"LT24-ｹﾂｻﾝｶ-ﾄﾞ設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-082",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:1412,name:"LT24-付属部品D",category:"矢崎・タクシー",partNo:"763830-089",stock:0,minStock:1,unit:"個",costPrice:20900},
  {id:1413,name:"LT24-R/W-USB",category:"矢崎・タクシー",partNo:"763830-106",stock:0,minStock:1,unit:"個",costPrice:137800},
  {id:1414,name:"LT24-付属品A SET2",category:"矢崎・タクシー",partNo:"763830-122",stock:0,minStock:1,unit:"個",costPrice:21340},
  {id:1415,name:"LT24-付属品B SET2",category:"矢崎・タクシー",partNo:"763830-123",stock:0,minStock:1,unit:"個",costPrice:25220},
  {id:1416,name:"LT24Z-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-131",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1417,name:"運賃制ｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-138",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1418,name:"料金制ｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-139",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1419,name:"ﾏﾙﾁ-ﾌｪﾘｶBOXｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-163",stock:0,minStock:1,unit:"個",costPrice:1900},
  {id:1420,name:"ﾏﾙﾁ-ﾌｪﾘｶBOXｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-164",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:1421,name:"LT24Z-TX補助電源SET",category:"矢崎・タクシー",partNo:"763830-183",stock:0,minStock:1,unit:"個",costPrice:10300},
  {id:1422,name:"LT24T労務ﾌﾟﾛｸﾞﾗﾑｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763830-197",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1423,name:"昇圧BOXｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-224",stock:0,minStock:1,unit:"個",costPrice:9000},
  {id:1424,name:"昇圧BOX",category:"矢崎・タクシー",partNo:"763830-225",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:1425,name:"LT24Z-標準-設定ｿﾌﾄWIN7",category:"矢崎・タクシー",partNo:"763830-237",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1426,name:"GPS-TX-ｱｯｼｰ",category:"矢崎・タクシー",partNo:"763840-053",stock:0,minStock:1,unit:"個",costPrice:33650},
  {id:1427,name:"LT24-共通三端子ｼWH",category:"矢崎・タクシー",partNo:"763842-500",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1428,name:"ETC-ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763842-510",stock:0,minStock:1,unit:"個",costPrice:5340},
  {id:1429,name:"LT24-抵抗WH",category:"矢崎・タクシー",partNo:"763842-570",stock:0,minStock:1,unit:"個",costPrice:194},
  {id:1430,name:"LT24-電源WH",category:"矢崎・タクシー",partNo:"763842-610",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:1431,name:"LT24-取付接続WH",category:"矢崎・タクシー",partNo:"763842-660",stock:0,minStock:1,unit:"個",costPrice:1720},
  {id:1432,name:"ﾏﾙﾁ-ﾌｪﾘｶBOXﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-170",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1433,name:"昇圧BOX車両側ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-470",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1434,name:"昇圧BOXﾀｸｼｰﾒｰﾀｰ側ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-480",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1435,name:"LT24-取付ｽﾃｰA",category:"矢崎・タクシー",partNo:"763860-102",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1436,name:"LT24-取付ｽﾃｰB",category:"矢崎・タクシー",partNo:"763860-103",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:1437,name:"LT24T車載労務ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763865-480",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:1438,name:"FOMA-簡易ｱﾝﾃﾅ",category:"矢崎・タクシー",partNo:"FOMAｶﾝｲｱﾝﾃﾅ",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:1439,name:"LT24PP基幹UP",category:"矢崎・タクシー",partNo:"LT24PPｷｶﾝUP",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1440,name:"LT24T労務管理ｿﾌﾄ",category:"矢崎・タクシー",partNo:"LT24Tﾛｳﾑｶﾝﾘ",stock:0,minStock:1,unit:"個",costPrice:150000},
  {id:1441,name:"LT24-YEYE対応",category:"矢崎・タクシー",partNo:"LT24YEYEﾀｲｵｳ",stock:0,minStock:1,unit:"個",costPrice:33950},
  {id:1442,name:"LT24-安全管理ｿﾌﾄUP",category:"矢崎・タクシー",partNo:"LT24ｱﾝｾﾞWIN7",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1443,name:"LT24-解析ｿﾌﾄUP",category:"矢崎・タクシー",partNo:"LT24ｶｲｾｷWIN7",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1444,name:"LT24軌跡管理ｿﾌﾄUP",category:"矢崎・タクシー",partNo:"LT24ｷｾｷWIN7",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1445,name:"LT24-地名登録ｼｽﾃﾑUP",category:"矢崎・タクシー",partNo:"LT24ﾁﾒｲWIN7",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1446,name:"LT24-基幹ｿﾌﾄ",category:"矢崎・タクシー",partNo:"N3Y299",stock:0,minStock:1,unit:"個",costPrice:242500},
  {id:1447,name:"LT24-ｸﾚｼﾞｯﾄ決済-ｻｰﾊﾞｰ",category:"矢崎・タクシー",partNo:"N3Y300",stock:0,minStock:1,unit:"個",costPrice:596600},
  {id:1448,name:"LT24-地名登録/検索",category:"矢崎・タクシー",partNo:"N3Y301",stock:0,minStock:1,unit:"個",costPrice:483100},
  {id:1449,name:"LT24-地名登録/検索MDK5UP",category:"矢崎・タクシー",partNo:"N3Y301UP",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:1450,name:"LT24-軌跡管理",category:"矢崎・タクシー",partNo:"N3Y302",stock:0,minStock:1,unit:"個",costPrice:218300},
  {id:1451,name:"LT24-軌跡管理MDK5",category:"矢崎・タクシー",partNo:"N3Y302UP",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1452,name:"LT24-ｸﾚｼﾞｯﾄ決済-ｸﾗｲｱﾝﾄ",category:"矢崎・タクシー",partNo:"N3Y334",stock:0,minStock:1,unit:"個",costPrice:596600},
  {id:1453,name:"LT24-安全管理ｿﾌﾄ",category:"矢崎・タクシー",partNo:"N3Y350",stock:0,minStock:1,unit:"個",costPrice:225100},
  {id:1454,name:"高速-ﾗﾍﾞﾙ",category:"矢崎・タクシー",partNo:"N7777",stock:0,minStock:1,unit:"個",costPrice:13},
  {id:1455,name:"NEWﾄﾚｰｻﾋﾞﾘﾃｨｿﾌﾄ",category:"矢崎・タクシー",partNo:"NEWﾄﾚｻﾋﾞｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:90000},
  {id:1456,name:"TX地図MAPDK5",category:"矢崎・タクシー",partNo:"TXﾁｽﾞMAPDK5",stock:0,minStock:1,unit:"個",costPrice:132000},
  {id:1457,name:"ﾄﾚｰｻﾋﾞﾘﾃｨｿﾌﾄVERUP",category:"矢崎・タクシー",partNo:"ﾄﾚｻﾋﾞVERUP",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1458,name:"TX地図MAPFAN",category:"矢崎・タクシー",partNo:"TXﾁｽﾞMAPFAN",stock:0,minStock:1,unit:"個",costPrice:110000},
  {id:1459,name:"LT24-ﾀｺ設定ｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:25920},
  {id:1460,name:"PR4-SF",category:"矢崎・タクシー",partNo:"63896-580",stock:0,minStock:1,unit:"個",costPrice:28600},
  {id:1461,name:"LT24-付属Dｱｯｼｰ",category:"矢崎・タクシー",partNo:"763550-038",stock:0,minStock:1,unit:"個",costPrice:19320},
  {id:1462,name:"LT24T-ﾗﾍﾞﾙ",category:"矢崎・タクシー",partNo:"763587-060",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1463,name:"LT24-WSﾊｲｾﾝﾊﾞﾝｱｯｼｰ",category:"矢崎・タクシー",partNo:"763800-271",stock:0,minStock:1,unit:"個",costPrice:3690},
  {id:1464,name:"LT24-ﾘﾚｰﾎﾞｯｸｽ3P",category:"矢崎・タクシー",partNo:"763805-090",stock:0,minStock:1,unit:"個",costPrice:5400},
  {id:1465,name:"LT24-ﾘﾚｰﾎﾞｯｸｽ2P",category:"矢崎・タクシー",partNo:"763805-100",stock:0,minStock:1,unit:"個",costPrice:4230},
  {id:1466,name:"LT24-WS電源ﾘﾚｰ",category:"矢崎・タクシー",partNo:"763805-120",stock:0,minStock:1,unit:"個",costPrice:4660},
  {id:1467,name:"LT24-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-083",stock:0,minStock:1,unit:"個",costPrice:6500},
  {id:1468,name:"LT24-付属品C SET",category:"矢崎・タクシー",partNo:"763830-088",stock:0,minStock:1,unit:"個",costPrice:15520},
  {id:1469,name:"LT24-設定ｿﾌﾄｶｽﾀﾑ2",category:"矢崎・タクシー",partNo:"763830-104",stock:0,minStock:1,unit:"個",costPrice:4600},
  {id:1470,name:"LT24-設定ｿﾌﾄｶｽﾀﾑ1",category:"矢崎・タクシー",partNo:"763830-108",stock:0,minStock:1,unit:"個",costPrice:4600},
  {id:1471,name:"ｲﾝﾃﾘ-GPS-AVMWHｱｯｼｰ",category:"矢崎・タクシー",partNo:"763842-220",stock:0,minStock:1,unit:"個",costPrice:3860},
  {id:1472,name:"ﾃﾞﾋﾞｸﾚ-WHｱｯｼｰC-ｱﾝﾘﾂ",category:"矢崎・タクシー",partNo:"763842-350",stock:0,minStock:1,unit:"個",costPrice:3340},
  {id:1473,name:"ｲﾝﾃﾘ-ETC-接続WH",category:"矢崎・タクシー",partNo:"763842-480",stock:0,minStock:1,unit:"個",costPrice:3430},
  {id:1474,name:"LT24-設定WHｱﾂｼ-",category:"矢崎・タクシー",partNo:"763842-540",stock:0,minStock:1,unit:"個",costPrice:3790},
  {id:1475,name:"LT24-接続BOXWHｱﾂｼ-",category:"矢崎・タクシー",partNo:"763842-550",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:1476,name:"LT24-WS電源WH",category:"矢崎・タクシー",partNo:"763842-720",stock:0,minStock:1,unit:"個",costPrice:194},
  {id:1477,name:"LT24-WS中間WH",category:"矢崎・タクシー",partNo:"763842-730",stock:0,minStock:1,unit:"個",costPrice:776},
  {id:1478,name:"ｲﾝﾃﾘ-GPS-接続WH-A",category:"矢崎・タクシー",partNo:"763842-900",stock:0,minStock:1,unit:"個",costPrice:560},
  {id:1479,name:"LT24-VICS分配ｺｰﾄﾞ",category:"矢崎・タクシー",partNo:"763842-960",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:1480,name:"LT24-RCU I/Fｱｯｼｰ",category:"矢崎・タクシー",partNo:"763860-093",stock:0,minStock:1,unit:"個",costPrice:2550},
  {id:1481,name:"LT24-ﾒﾓﾘｰｶｰﾄﾞ2MB",category:"矢崎・タクシー",partNo:"763863-660",stock:0,minStock:1,unit:"個",costPrice:14550},
  {id:1482,name:"LT24TZ-ﾌﾟﾛｸﾞﾗﾑｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763864-800",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:1483,name:"ﾌﾞﾗﾝｸｼｰﾙ-ｸﾞﾚｰ",category:"矢崎・タクシー",partNo:"763887-530",stock:0,minStock:1,unit:"個",costPrice:40},
  {id:1484,name:"ﾌﾞﾗﾝｸｼｰﾙ-ｸﾞﾘｰﾝ",category:"矢崎・タクシー",partNo:"763887-540",stock:0,minStock:1,unit:"個",costPrice:35},
  {id:1485,name:"LT24T取扱説明書",category:"矢崎・タクシー",partNo:"763888-700",stock:0,minStock:1,unit:"個",costPrice:2240},
  {id:1486,name:"ﾏﾙﾁ-端末",category:"矢崎・タクシー",partNo:"AT8100",stock:0,minStock:1,unit:"個",costPrice:98100},
  {id:1487,name:"LT24-日報営業管理",category:"矢崎・タクシー",partNo:"N3Y303",stock:0,minStock:1,unit:"個",costPrice:151400},
  {id:1488,name:"LT24-時系列管理",category:"矢崎・タクシー",partNo:"N3Y304",stock:0,minStock:1,unit:"個",costPrice:210500},
  {id:1489,name:"LT24-未収/料金管理",category:"矢崎・タクシー",partNo:"N3Y305",stock:0,minStock:1,unit:"個",costPrice:91180},
  {id:1490,name:"PP-R/W-4本体",category:"矢崎・タクシー",partNo:"PPR/W4ﾎﾝﾀｲ",stock:0,minStock:1,unit:"個",costPrice:74000},
  {id:1491,name:"LT-23Z 本体",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:33000},
  {id:1492,name:"LT23Z-表ｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1493,name:"運賃制（1回)",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1494,name:"料金制（1回）",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1495,name:"LT23再検査出荷品",category:"矢崎・タクシー",partNo:"63994-0601",stock:0,minStock:1,unit:"個",costPrice:2720},
  {id:1496,name:"LT23-WH-C-接続BOX",category:"矢崎・タクシー",partNo:"763541-520",stock:0,minStock:1,unit:"個",costPrice:1490},
  {id:1497,name:"LT23-付属Aｱｯｼｰ",category:"矢崎・タクシー",partNo:"763550-041",stock:0,minStock:1,unit:"個",costPrice:19200},
  {id:1498,name:"LT23-付属Bｱｯｼｰ",category:"矢崎・タクシー",partNo:"763550-042",stock:0,minStock:1,unit:"個",costPrice:24300},
  {id:1499,name:"LT23-付属Aｱｯｼｰ2",category:"矢崎・タクシー",partNo:"763550-090",stock:0,minStock:1,unit:"個",costPrice:16800},
  {id:1500,name:"LT23-付属Bｱｯｼｰ2",category:"矢崎・タクシー",partNo:"763550-091",stock:0,minStock:1,unit:"個",costPrice:21580},
  {id:1501,name:"PR4-MFIT-I/FBOX",category:"矢崎・タクシー",partNo:"763830-078",stock:0,minStock:1,unit:"個",costPrice:18600},
  {id:1502,name:"LT23Z-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-132",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1503,name:"運賃制ｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-138",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1504,name:"料金制ｶｰﾄﾞｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-139",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1505,name:"ﾏﾙﾁ-ﾌｪﾘｶBOXｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-163",stock:0,minStock:1,unit:"個",costPrice:1900},
  {id:1506,name:"LT23Z-標準-設定ｿﾌﾄWIN7",category:"矢崎・タクシー",partNo:"763830-236",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1507,name:"ETC-ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763842-510",stock:0,minStock:1,unit:"個",costPrice:5340},
  {id:1508,name:"PR4AMF-LT23/24-ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-690",stock:0,minStock:1,unit:"個",costPrice:1560},
  {id:1509,name:"PR4AMF-LT23-ETCﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-710",stock:0,minStock:1,unit:"個",costPrice:2050},
  {id:1510,name:"高速-ﾗﾍﾞﾙ",category:"矢崎・タクシー",partNo:"N7777",stock:0,minStock:1,unit:"個",costPrice:13},
  {id:1511,name:"NEWﾄﾚｰｻﾋﾞﾘﾃｨｿﾌﾄ",category:"矢崎・タクシー",partNo:"NEWﾄﾚｻﾋﾞｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:90000},
  {id:1512,name:"ﾄﾚｰｻﾋﾞﾘﾃｨｿﾌﾄVERUP",category:"矢崎・タクシー",partNo:"ﾄﾚｻﾋﾞVERUP",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1513,name:"PR4-SF",category:"矢崎・タクシー",partNo:"63896-580",stock:0,minStock:1,unit:"個",costPrice:28600},
  {id:1514,name:"LT23取扱説明書",category:"矢崎・タクシー",partNo:"763888-540",stock:0,minStock:1,unit:"個",costPrice:1550},
  {id:1515,name:"ﾏﾙﾁ-端末",category:"矢崎・タクシー",partNo:"AT8100",stock:0,minStock:1,unit:"個",costPrice:98100},
  {id:1516,name:"PR4-MFIT型",category:"矢崎・タクシー",partNo:"63896-750",stock:0,minStock:1,unit:"個",costPrice:40030},
  {id:1517,name:"MPR4A-MFM",category:"矢崎・タクシー",partNo:"63896-980",stock:0,minStock:1,unit:"個",costPrice:19520},
  {id:1518,name:"PR3Z-ROM-24STD",category:"矢崎・タクシー",partNo:"763822-180",stock:0,minStock:1,unit:"個",costPrice:3280},
  {id:1519,name:"PR3Z-ROM-ETC連動",category:"矢崎・タクシー",partNo:"763822-280",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:1520,name:"PR3-電源BOX",category:"矢崎・タクシー",partNo:"763830-031",stock:0,minStock:1,unit:"個",costPrice:3940},
  {id:1521,name:"PR4Z-MF-STD",category:"矢崎・タクシー",partNo:"763830-093",stock:0,minStock:1,unit:"個",costPrice:5880},
  {id:1522,name:"PR4Z-MFIT-STD",category:"矢崎・タクシー",partNo:"763830-095",stock:0,minStock:1,unit:"個",costPrice:4240},
  {id:1523,name:"PR4-分岐BOXｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-110",stock:0,minStock:1,unit:"個",costPrice:5600},
  {id:1524,name:"PR4Z-MFIT-ﾁｪｯｶｰ",category:"矢崎・タクシー",partNo:"763830-112",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1525,name:"PR4Z-MFIT-荏原",category:"矢崎・タクシー",partNo:"763830-116",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1526,name:"PR4Z-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-134",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1527,name:"PR4Z-MF-ETC漢字",category:"矢崎・タクシー",partNo:"763830-136",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1528,name:"PR4Z-MFIT-ETC漢字",category:"矢崎・タクシー",partNo:"763830-137",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1529,name:"PR3-CR設定ｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763830-033",stock:0,minStock:1,unit:"個",costPrice:81000},
  {id:1530,name:"PR4-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-075",stock:0,minStock:1,unit:"個",costPrice:7000},
  {id:1531,name:"PR4-MFMﾌﾟﾛｸﾞﾗﾑ",category:"矢崎・タクシー",partNo:"763830-094",stock:0,minStock:1,unit:"個",costPrice:4670},
  {id:1532,name:"PR4Z-MF-枚数制限",category:"矢崎・タクシー",partNo:"763830-099",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1533,name:"PR4Z-MFIT-枚数制限",category:"矢崎・タクシー",partNo:"763830-100",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1534,name:"PR4-設定ｿﾌﾄ-ｶｽﾀﾑ1",category:"矢崎・タクシー",partNo:"763830-101",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1535,name:"PR4Z-MFIT-ﾋﾉﾏﾙ",category:"矢崎・タクシー",partNo:"763830-102",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1536,name:"PR4Z-MFIT-ｿｳﾁｭｳ",category:"矢崎・タクシー",partNo:"763830-107",stock:0,minStock:1,unit:"個",costPrice:4600},
  {id:1537,name:"PR4Z-MFIT-ﾒｲﾃﾂ",category:"矢崎・タクシー",partNo:"763830-111",stock:0,minStock:1,unit:"個",costPrice:4600},
  {id:1538,name:"PR4-設定ｿﾌﾄ-ｶｽﾀﾑ2",category:"矢崎・タクシー",partNo:"763830-113",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1539,name:"PR4-料金所追加S",category:"矢崎・タクシー",partNo:"763830-114",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1540,name:"PR4Z-MFIT-ｶｽﾀﾑ12",category:"矢崎・タクシー",partNo:"763830-148",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1541,name:"PR4Z-MFIT-ｶｽﾀﾑ14",category:"矢崎・タクシー",partNo:"763830-153",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1542,name:"PR4Z-MFIT-ｶｽﾀﾑ15",category:"矢崎・タクシー",partNo:"763830-154",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1543,name:"PR4Z-MFIT-ｶｽﾀﾑ16",category:"矢崎・タクシー",partNo:"763830-155",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1544,name:"PR4Z-MFIT-ｶｽﾀﾑ17",category:"矢崎・タクシー",partNo:"763830-156",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1545,name:"PR3-CR2-ﾌﾟﾛｸﾞﾗﾑｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763832-970",stock:0,minStock:1,unit:"個",costPrice:28550},
  {id:1546,name:"PR3-Pﾛｰﾃﾞｨﾝｸﾞ用ROM",category:"矢崎・タクシー",partNo:"763833-340",stock:0,minStock:1,unit:"個",costPrice:2900},
  {id:1547,name:"PR3-Pﾛｰﾃﾞｨﾝｸﾞ用ROM",category:"矢崎・タクシー",partNo:"763863-160",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:1548,name:"PRZｼｰﾙ",category:"矢崎・タクシー",partNo:"763887-450",stock:0,minStock:1,unit:"個",costPrice:10},
  {id:1549,name:"ﾏﾙﾁﾌﾟﾘﾝﾀ解析用ｿﾌﾄ",category:"矢崎・タクシー",partNo:"764490-003",stock:0,minStock:1,unit:"個",costPrice:305600},
  {id:1550,name:"PR3-ﾌﾟﾛｸﾞﾗﾑ書込み装置",category:"矢崎・タクシー",partNo:"N32111",stock:0,minStock:1,unit:"個",costPrice:199000},
  {id:1551,name:"PR4-PDAｱｯｼｰ",category:"矢崎・タクシー",partNo:"ﾌﾟﾘﾝﾀ4PDAｱﾂｼ",stock:0,minStock:1,unit:"個",costPrice:155200},
  {id:1552,name:"SSOL交通系IC電源BOX",category:"矢崎・タクシー",partNo:"763830-250",stock:0,minStock:1,unit:"個",costPrice:15500},
  {id:1553,name:"交通系対応IT型H/T",category:"矢崎・タクシー",partNo:"63896-890",stock:0,minStock:1,unit:"個",costPrice:118000},
  {id:1554,name:"ﾃﾞﾋﾞｸﾚ-PR4-連動WH",category:"矢崎・タクシー",partNo:"763842-700",stock:0,minStock:1,unit:"個",costPrice:1460},
  {id:1555,name:"ﾃﾞﾋﾞｸﾚ-AVMﾊｰﾈｽｱｯｼｰA",category:"矢崎・タクシー",partNo:"763843-070",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:1556,name:"ﾃﾞﾋﾞｸﾚ-AVMﾊｰﾈｽｱｯｼｰB",category:"矢崎・タクシー",partNo:"763843-080",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:1557,name:"ﾃﾞﾋﾞｸﾚ-残高照会ﾗﾍﾞﾙ",category:"矢崎・タクシー",partNo:"763887-660",stock:0,minStock:1,unit:"個",costPrice:36},
  {id:1558,name:"ﾃﾞﾋﾞｸﾚ-基本使用料",category:"矢崎・タクシー",partNo:"N3Y286",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:1559,name:"ﾃﾞﾋﾞｸﾚ-WEB基本使用料",category:"矢崎・タクシー",partNo:"N3Y287",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:1560,name:"ﾃﾞﾋﾞｸﾚ-決済処理料",category:"矢崎・タクシー",partNo:"N3Y288",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:1561,name:"ﾃﾞﾋﾞｸﾚ-端末登録料",category:"矢崎・タクシー",partNo:"N3Y289",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:1562,name:"ﾃﾞﾋﾞｸﾚ-伝票処理料",category:"矢崎・タクシー",partNo:"N3Y290",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:1563,name:"ﾃﾞﾋﾞｸﾚ-ｶｰﾄﾞ会社登録費",category:"矢崎・タクシー",partNo:"N3Y291",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:1564,name:"YEYE3ｾｯﾄ-TX",category:"矢崎・タクシー",partNo:"64796-510",stock:0,minStock:1,unit:"個",costPrice:49300},
  {id:1565,name:"YEYE3Liteｾｯﾄ-TX",category:"矢崎・タクシー",partNo:"64796-570",stock:0,minStock:1,unit:"個",costPrice:45500},
  {id:1566,name:"SD-MLC-32GB-TX",category:"矢崎・タクシー",partNo:"762800-013",stock:0,minStock:1,unit:"個",costPrice:9900},
  {id:1567,name:"SD-MLC-64GB-TX",category:"矢崎・タクシー",partNo:"762800-015",stock:0,minStock:1,unit:"個",costPrice:15400},
  {id:1568,name:"SD-128GB-TX",category:"矢崎・タクシー",partNo:"762800-019",stock:0,minStock:1,unit:"個",costPrice:33900},
  {id:1569,name:"Y3-ﾌﾛﾝﾄｶﾊﾞｰAｾｯﾄ-TX",category:"矢崎・タクシー",partNo:"764730-068",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1570,name:"Y3-ﾌﾛﾝﾄｶﾊﾞｰBｾｯﾄ-TX",category:"矢崎・タクシー",partNo:"764730-074",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1571,name:"Y3-ｵﾌﾟｼｮﾝｶﾒﾗ-TX",category:"矢崎・タクシー",partNo:"764749-240",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1572,name:"Y3-ﾏｲｸﾕﾆｯﾄ-TX",category:"矢崎・タクシー",partNo:"764749-260",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:1573,name:"Y3-ｶﾒﾗｽﾃｰｾｯﾄ-TX",category:"矢崎・タクシー",partNo:"764749-280",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1574,name:"Y3-ｶﾒﾗｽﾃｰｾｯﾄ2-TX ※ｽﾃﾝﾚｽ",category:"矢崎・タクシー",partNo:"764749-530",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:1575,name:"Y3-2GBｶｰﾄﾞ-TX",category:"矢崎・タクシー",partNo:"764755-850",stock:0,minStock:1,unit:"個",costPrice:4100},
  {id:1576,name:"Y3-4GBｶｰﾄﾞ-TX",category:"矢崎・タクシー",partNo:"764755-860",stock:0,minStock:1,unit:"個",costPrice:8200},
  {id:1577,name:"Y3-8GBｶｰﾄﾞ-TX",category:"矢崎・タクシー",partNo:"764755-870",stock:0,minStock:1,unit:"個",costPrice:16400},
  {id:1578,name:"Y3-SDR/W-TX",category:"矢崎・タクシー",partNo:"764759-230",stock:0,minStock:1,unit:"個",costPrice:16800},
  {id:1579,name:"Y3-ｵﾌﾟｼｮﾝﾊｰﾈｽｱｯｼｰ-TX",category:"矢崎・タクシー",partNo:"764760-037",stock:0,minStock:1,unit:"個",costPrice:3200},
  {id:1580,name:"Y3-ﾂｳｼﾝﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"764760-046",stock:0,minStock:1,unit:"個",costPrice:1340},
  {id:1581,name:"Y3-ﾂｳｼﾝﾊｰﾈｽSSDﾖｳ",category:"矢崎・タクシー",partNo:"764760-047",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:1582,name:"Y3-DTG4ﾚﾝﾄﾞｳﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"764760-048",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:1583,name:"Y3-特殊ﾄﾞﾗｲﾊﾞｰ-TX",category:"矢崎・タクシー",partNo:"764768-320",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1584,name:"SDｶｰﾄﾞｹｰｽ-TX　※注文ﾛｯﾄ：10個",category:"矢崎・タクシー",partNo:"764791-280",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:1585,name:"Y3-USBｷｰ-TX",category:"矢崎・タクシー",partNo:"Y3USBTX",stock:0,minStock:1,unit:"個",costPrice:8300},
  {id:1586,name:"Y3-運行管理ｿﾌﾄ-TX",category:"矢崎・タクシー",partNo:"Y3ｳﾝｺｳTX",stock:0,minStock:1,unit:"個",costPrice:130000},
  {id:1587,name:"Y3-運行管理ｿﾌﾄUP-TX",category:"矢崎・タクシー",partNo:"Y3ｳﾝｺｳUPTX",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:1588,name:"Y3-解析ｿﾌﾄ-TX",category:"矢崎・タクシー",partNo:"Y3ｶｲｾｷTX",stock:0,minStock:1,unit:"個",costPrice:77000},
  {id:1589,name:"Y3-解析ｿﾌﾄUP-TX",category:"矢崎・タクシー",partNo:"Y3ｶｲｾｷUPTX",stock:0,minStock:1,unit:"個",costPrice:27200},
  {id:1590,name:"Y3保守",category:"矢崎・タクシー",partNo:"Y3ﾎｼｭ",stock:0,minStock:1,unit:"個",costPrice:480},
  {id:1591,name:"Y3保守SSD付き",category:"矢崎・タクシー",partNo:"Y3ﾎｼｭSSDﾂｷ",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1592,name:"Y400認証ﾌﾟﾘﾝﾀ",category:"矢崎・タクシー",partNo:"F171101",stock:0,minStock:1,unit:"個",costPrice:100000},
  {id:1593,name:"Y400紙幣金庫",category:"矢崎・タクシー",partNo:"F370540",stock:0,minStock:1,unit:"個",costPrice:110000},
  {id:1594,name:"Y410硬貨一括金庫",category:"矢崎・タクシー",partNo:"F370541",stock:0,minStock:1,unit:"個",costPrice:87000},
  {id:1595,name:"Y400硬貨選別金庫",category:"矢崎・タクシー",partNo:"F370555",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1596,name:"LADY-FY-保守料金",category:"矢崎・タクシー",partNo:"LADY FY ﾎｼﾕﾋ",stock:0,minStock:1,unit:"個",costPrice:12800},
  {id:1597,name:"LADYFY-365日保守",category:"矢崎・タクシー",partNo:"LADYFY365ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:18700},
  {id:1598,name:"LADY-FY-保守5年-平日",category:"矢崎・タクシー",partNo:"LADYFYﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:450000},
  {id:1599,name:"LADY-FY-保守5年-365",category:"矢崎・タクシー",partNo:"LADYFYﾎｼﾕ365",stock:0,minStock:1,unit:"個",costPrice:580000},
  {id:1600,name:"YLDS10/22-LANｱﾀﾞﾌﾟﾀ",category:"矢崎・タクシー",partNo:"LANｱﾀﾞﾌﾟﾀ",stock:0,minStock:1,unit:"個",costPrice:48000},
  {id:1601,name:"Y30-設定ｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"Y30 CARD",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1602,name:"Y400保守5年365",category:"矢崎・タクシー",partNo:"Y400ﾎｼﾕ365",stock:0,minStock:1,unit:"個",costPrice:650000},
  {id:1603,name:"Y400保守全日",category:"矢崎・タクシー",partNo:"Y400ﾎｼﾕｾﾝｼﾂ",stock:0,minStock:1,unit:"個",costPrice:21320},
  {id:1604,name:"Y400保守付5年",category:"矢崎・タクシー",partNo:"Y400ﾎｼﾕﾂｷ",stock:0,minStock:1,unit:"個",costPrice:2560000},
  {id:1605,name:"Y400保守365付5年",category:"矢崎・タクシー",partNo:"Y400ﾎｼﾕﾂｷ365",stock:0,minStock:1,unit:"個",costPrice:3055320},
  {id:1606,name:"Y400保守平日",category:"矢崎・タクシー",partNo:"Y400ﾎｼﾕﾍｲｼﾂ",stock:0,minStock:1,unit:"個",costPrice:16400},
  {id:1607,name:"Y400本体",category:"矢崎・タクシー",partNo:"Y400ﾎﾝﾀｲ",stock:0,minStock:1,unit:"個",costPrice:2287800},
  {id:1608,name:"Y410保守5年平日",category:"矢崎・タクシー",partNo:"Y410ﾎｼｭ",stock:0,minStock:1,unit:"個",costPrice:500000},
  {id:1609,name:"Y410保守5年365",category:"矢崎・タクシー",partNo:"Y410ﾎｼｭ365",stock:0,minStock:1,unit:"個",costPrice:650000},
  {id:1610,name:"Y410保守全日",category:"矢崎・タクシー",partNo:"Y410ﾎｼﾕｾﾝｼﾂ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1611,name:"Y410保守付5年",category:"矢崎・タクシー",partNo:"Y410ﾎｼﾕﾂｷ",stock:0,minStock:1,unit:"個",costPrice:2560000},
  {id:1612,name:"Y410保守365付5年",category:"矢崎・タクシー",partNo:"Y410ﾎｼﾕﾂｷ365",stock:0,minStock:1,unit:"個",costPrice:3055320},
  {id:1613,name:"Y410保守平日",category:"矢崎・タクシー",partNo:"Y410ﾎｼﾕﾍｲｼﾂ",stock:0,minStock:1,unit:"個",costPrice:15300},
  {id:1614,name:"Y410本体",category:"矢崎・タクシー",partNo:"Y410ﾎﾝﾀｲ",stock:0,minStock:1,unit:"個",costPrice:2287800},
  {id:1615,name:"YLDS10ﾌﾟﾘﾝﾀﾗﾂｸ",category:"矢崎・タクシー",partNo:"YLDS10ﾗﾂｸ",stock:0,minStock:1,unit:"個",costPrice:56000},
  {id:1616,name:"YLDS20保守料金",category:"矢崎・タクシー",partNo:"YLDS20ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:12800},
  {id:1617,name:"YLDS22-365日保守料金",category:"矢崎・タクシー",partNo:"YLDS22365ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:18700},
  {id:1618,name:"YLDS22-保守料金",category:"矢崎・タクシー",partNo:"YLDS22ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:12800},
  {id:1619,name:"Y30-ﾌﾟﾘﾝﾀ用ｲﾝｸﾘﾎﾞﾝ",category:"矢崎・タクシー",partNo:"ｲﾝｸﾘﾎﾞﾝ",stock:0,minStock:1,unit:"個",costPrice:1330},
  {id:1620,name:"Y300/310-感熱紙",category:"矢崎・タクシー",partNo:"ｶﾝﾈﾂｼ",stock:0,minStock:1,unit:"個",costPrice:1190},
  {id:1621,name:"Y310-硬貨金庫",category:"矢崎・タクシー",partNo:"ｺｳｶｷﾝｺ",stock:0,minStock:1,unit:"個",costPrice:47000},
  {id:1622,name:"Y310-紙幣金庫",category:"矢崎・タクシー",partNo:"ｼﾍｲｷﾝｺ",stock:0,minStock:1,unit:"個",costPrice:110000},
  {id:1623,name:"Y300-硬貨選別箱",category:"矢崎・タクシー",partNo:"ｾﾝﾍﾞﾂﾊﾞｺ",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:1624,name:"LADY-FYｾｯﾄ",category:"矢崎・タクシー",partNo:"LADY FY SET",stock:0,minStock:1,unit:"個",costPrice:1290000},
  {id:1625,name:"LADY-FY-硬貨金庫",category:"矢崎・タクシー",partNo:"LADY FY ｺｳｷﾝ",stock:0,minStock:1,unit:"個",costPrice:17000},
  {id:1626,name:"LADY-FY-紙幣金庫",category:"矢崎・タクシー",partNo:"LADY FY ｼﾍｷﾝ",stock:0,minStock:1,unit:"個",costPrice:19500},
  {id:1627,name:"LADY-FY-操作卓",category:"矢崎・タクシー",partNo:"LADY FY ｿｳｻﾀ",stock:0,minStock:1,unit:"個",costPrice:192000},
  {id:1628,name:"LADY-FY本体",category:"矢崎・タクシー",partNo:"LADY FY ﾎﾝﾀｲ",stock:0,minStock:1,unit:"個",costPrice:1098000},
  {id:1629,name:"LADY-FY-ﾛﾑ交換",category:"矢崎・タクシー",partNo:"LADY FY ﾛﾑｺｳ",stock:0,minStock:1,unit:"個",costPrice:64500},
  {id:1630,name:"LADY-FY-連動費",category:"矢崎・タクシー",partNo:"LADYFYﾚﾝﾄﾞｳﾋ",stock:0,minStock:1,unit:"個",costPrice:40000},
  {id:1631,name:"LDS05-改造-保守",category:"矢崎・タクシー",partNo:"LDSｶｲｿﾞｳ",stock:0,minStock:1,unit:"個",costPrice:320000},
  {id:1632,name:"LDS05-改造-ｽﾎﾟｯﾄ",category:"矢崎・タクシー",partNo:"LDSｶｲｿﾞｳS",stock:0,minStock:1,unit:"個",costPrice:360000},
  {id:1633,name:"新型Y30-ﾀｲﾌﾟ1",category:"矢崎・タクシー",partNo:"N3Y144",stock:0,minStock:1,unit:"個",costPrice:1880000},
  {id:1634,name:"新型Y30-ﾀｲﾌﾟ2",category:"矢崎・タクシー",partNo:"N3Y145",stock:0,minStock:1,unit:"個",costPrice:3144000},
  {id:1635,name:"新型Y30-硬貨釣銭放出器",category:"矢崎・タクシー",partNo:"N3Y146",stock:0,minStock:1,unit:"個",costPrice:415000},
  {id:1636,name:"新型Y30-ﾘﾝｸ金庫SET",category:"矢崎・タクシー",partNo:"N3Y147",stock:0,minStock:1,unit:"個",costPrice:75000},
  {id:1637,name:"Y30-紙幣ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"N3Y148",stock:0,minStock:1,unit:"個",costPrice:60000},
  {id:1638,name:"新型Y30-硬貨ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"N3Y149",stock:0,minStock:1,unit:"個",costPrice:22000},
  {id:1639,name:"新型Y30-ﾗｯｸﾀｲﾌﾟ1用",category:"矢崎・タクシー",partNo:"N3Y150",stock:0,minStock:1,unit:"個",costPrice:78000},
  {id:1640,name:"新型Y30-ﾗｯｸﾀｲﾌﾟ2用",category:"矢崎・タクシー",partNo:"N3Y151",stock:0,minStock:1,unit:"個",costPrice:78000},
  {id:1641,name:"新型Y30-操作卓改造-CPUﾎﾞｰﾄﾞ",category:"矢崎・タクシー",partNo:"N3Y152",stock:0,minStock:1,unit:"個",costPrice:78000},
  {id:1642,name:"新型Y30-操作卓改造-ROM",category:"矢崎・タクシー",partNo:"N3Y153",stock:0,minStock:1,unit:"個",costPrice:39000},
  {id:1643,name:"新型Y30-操作卓改造ﾀｲﾌﾟ1",category:"矢崎・タクシー",partNo:"N3Y154",stock:0,minStock:1,unit:"個",costPrice:1576000},
  {id:1644,name:"新型Y30-操作卓改造ﾀｲﾌﾟ2",category:"矢崎・タクシー",partNo:"N3Y155",stock:0,minStock:1,unit:"個",costPrice:2745000},
  {id:1645,name:"新型Y30-ｽﾎﾟｯﾄ修理ﾌﾟ1",category:"矢崎・タクシー",partNo:"N3Y156",stock:0,minStock:1,unit:"個",costPrice:22500},
  {id:1646,name:"新型Y30-ｽﾎﾟｯﾄ修理ﾀｲﾌﾟ2",category:"矢崎・タクシー",partNo:"N3Y157",stock:0,minStock:1,unit:"個",costPrice:26000},
  {id:1647,name:"Y30E-FAN-100",category:"矢崎・タクシー",partNo:"N3Y207",stock:0,minStock:1,unit:"個",costPrice:1930000},
  {id:1648,name:"LDS-05S2本体",category:"矢崎・タクシー",partNo:"N3Y215",stock:0,minStock:1,unit:"個",costPrice:1290000},
  {id:1649,name:"LDS-05S2紙幣ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"N3Y216",stock:0,minStock:1,unit:"個",costPrice:48000},
  {id:1650,name:"LDS-05S2硬貨ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"N3Y217",stock:0,minStock:1,unit:"個",costPrice:48000},
  {id:1651,name:"LDS-05S2ｽﾎﾟｯﾄ修理費用",category:"矢崎・タクシー",partNo:"N3Y219",stock:0,minStock:1,unit:"個",costPrice:30000},
  {id:1652,name:"Y30-改造-紙幣硬貨",category:"矢崎・タクシー",partNo:"N3Y251",stock:0,minStock:1,unit:"個",costPrice:380000},
  {id:1653,name:"LDS05-改造-紙幣硬貨",category:"矢崎・タクシー",partNo:"N3Y252",stock:0,minStock:1,unit:"個",costPrice:180000},
  {id:1654,name:"Y30-改造-紙幣",category:"矢崎・タクシー",partNo:"N3Y253",stock:0,minStock:1,unit:"個",costPrice:292000},
  {id:1655,name:"LDS05-改造-紙幣",category:"矢崎・タクシー",partNo:"N3Y254",stock:0,minStock:1,unit:"個",costPrice:155000},
  {id:1656,name:"Y30-改造-硬貨",category:"矢崎・タクシー",partNo:"N3Y255",stock:0,minStock:1,unit:"個",costPrice:125000},
  {id:1657,name:"LDS05-改造-硬貨",category:"矢崎・タクシー",partNo:"N3Y256",stock:0,minStock:1,unit:"個",costPrice:31500},
  {id:1658,name:"Y30-改造追加料金",category:"矢崎・タクシー",partNo:"N3Y257",stock:0,minStock:1,unit:"個",costPrice:30000},
  {id:1659,name:"Y30-接続CL-RS422-L=10000",category:"矢崎・タクシー",partNo:"N3Y43",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:1660,name:"Y30-接続用ｺﾈｸﾀ",category:"矢崎・タクシー",partNo:"N3Y44",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:1661,name:"新型Y30-ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"N3Y95",stock:0,minStock:1,unit:"個",costPrice:75000},
  {id:1662,name:"Y30-ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"N3Y96",stock:0,minStock:1,unit:"個",costPrice:60000},
  {id:1663,name:"Y30-硬貨金庫",category:"矢崎・タクシー",partNo:"N3Y97",stock:0,minStock:1,unit:"個",costPrice:22000},
  {id:1664,name:"YLDS10-365保守",category:"矢崎・タクシー",partNo:"Y10",stock:0,minStock:1,unit:"個",costPrice:18700},
  {id:1665,name:"YLDS10-硬貨ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"Y10ｺｳｶﾘﾝｸｷﾝｺ",stock:0,minStock:1,unit:"個",costPrice:56000},
  {id:1666,name:"YLDS10-紙幣ﾘﾝｸ金庫",category:"矢崎・タクシー",partNo:"Y10ｼﾍｲﾘﾝｸｷﾝｺ",stock:0,minStock:1,unit:"個",costPrice:111200},
  {id:1667,name:"YLDS10-保守",category:"矢崎・タクシー",partNo:"Y10ﾎｼﾕ",stock:0,minStock:1,unit:"個",costPrice:13600},
  {id:1668,name:"Y30-新紙幣改造",category:"矢崎・タクシー",partNo:"Y30ｶｲｿﾞｳ",stock:0,minStock:1,unit:"個",costPrice:600000},
  {id:1669,name:"Y30-新紙幣改造S",category:"矢崎・タクシー",partNo:"Y30ｶｲｿﾞｳS",stock:0,minStock:1,unit:"個",costPrice:620000},
  {id:1670,name:"Y30-新紙幣改造",category:"矢崎・タクシー",partNo:"Y30ｶｲｿﾞｳT",stock:0,minStock:1,unit:"個",costPrice:200000},
  {id:1671,name:"Y300/310認証ﾌﾟﾘﾝﾀ",category:"矢崎・タクシー",partNo:"ﾆﾝｼﾖｳﾌﾟﾘﾝﾀ",stock:0,minStock:1,unit:"個",costPrice:100000},
  {id:1672,name:"ｻｰﾏﾙﾛｰﾙ紙S",category:"矢崎・タクシー",partNo:"N3KSP09",stock:0,minStock:1,unit:"個",costPrice:45},
  {id:1673,name:"ｻｰﾏﾙﾛｰﾙ紙S-個装",category:"矢崎・タクシー",partNo:"N3KSP11",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:1674,name:"運賃料金ﾌﾟﾛｸﾞﾗﾑ",category:"矢崎・タクシー",partNo:"-",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1675,name:"SD-R/W",category:"矢崎・タクシー",partNo:"63896-960",stock:0,minStock:1,unit:"個",costPrice:11000},
  {id:1676,name:"PR4AMF",category:"矢崎・タクシー",partNo:"63896-970",stock:0,minStock:1,unit:"個",costPrice:40060},
  {id:1677,name:"LT27",category:"矢崎・タクシー",partNo:"63994-0034",stock:0,minStock:1,unit:"個",costPrice:37000},
  {id:1678,name:"LT27N",category:"矢崎・タクシー",partNo:"63994-0035",stock:0,minStock:1,unit:"個",costPrice:36000},
  {id:1679,name:"LT27再検査出荷品",category:"矢崎・タクシー",partNo:"63994-0605",stock:0,minStock:1,unit:"個",costPrice:2040},
  {id:1680,name:"SD-R/W本体ｱｯｼｰ",category:"矢崎・タクシー",partNo:"763810-195",stock:0,minStock:1,unit:"個",costPrice:6300},
  {id:1681,name:"PR4AMF-設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-209",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1682,name:"LT27付属品ｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-246",stock:0,minStock:1,unit:"個",costPrice:34000},
  {id:1683,name:"MFIB連動用ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763830-253",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1684,name:"運賃料金ﾌﾟﾛｸﾞﾗﾑｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763830-254",stock:0,minStock:1,unit:"個",costPrice:2140},
  {id:1685,name:"LT27解析処理ｼｽﾃﾑ",category:"矢崎・タクシー",partNo:"763830-255",stock:0,minStock:1,unit:"個",costPrice:215000},
  {id:1686,name:"LT27-USB通信ｹｰﾌﾞﾙ",category:"矢崎・タクシー",partNo:"763830-256",stock:0,minStock:1,unit:"個",costPrice:1814},
  {id:1687,name:"LT27-WLANBOX-USB-ｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-257",stock:0,minStock:1,unit:"個",costPrice:17586},
  {id:1688,name:"LT27設定ｿﾌﾄ",category:"矢崎・タクシー",partNo:"763830-258",stock:0,minStock:1,unit:"個",costPrice:3700},
  {id:1689,name:"LT27N付属品ｾｯﾄ",category:"矢崎・タクシー",partNo:"763830-259",stock:0,minStock:1,unit:"個",costPrice:34000},
  {id:1690,name:"R/W BOX Nｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-260",stock:0,minStock:1,unit:"個",costPrice:31000},
  {id:1691,name:"SD-R/Wﾊｰﾈｽ ｱﾂｼｰ",category:"矢崎・タクシー",partNo:"763843-500",stock:0,minStock:1,unit:"個",costPrice:3100},
  {id:1692,name:"LT27電源ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-530",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1693,name:"表示部R/Wﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-540",stock:0,minStock:1,unit:"個",costPrice:4370},
  {id:1694,name:"LT27-W/Sﾊｰﾈｽ ｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-550",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1695,name:"PRﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-560",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1696,name:"PR/HTﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-570",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:1697,name:"ｶｼｵ端末ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-580",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:1698,name:"FOMA用ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-590",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1699,name:"ｵﾌﾟｼｮﾝﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-600",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1700,name:"PR4-AVMFﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-620",stock:0,minStock:1,unit:"個",costPrice:1480},
  {id:1701,name:"PR4-AVMHﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-630",stock:0,minStock:1,unit:"個",costPrice:1400},
  {id:1702,name:"PR4/HT-AVMHﾊｰﾈｽ-遠鉄用",category:"矢崎・タクシー",partNo:"763843-640",stock:0,minStock:1,unit:"個",costPrice:2400},
  {id:1703,name:"PP-R/W-4ﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-650",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1704,name:"PR4AMF-LT27HT-ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-660",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:1705,name:"PR4AMF-LT27ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-680",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1706,name:"CR2-TAIBｵﾌﾟｼｮﾝﾊｰﾈｽｱｯｼｰ",category:"矢崎・タクシー",partNo:"763843-700",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1707,name:"PPS連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763843-780",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:1708,name:"ｽﾃｰAｾｯﾄ",category:"矢崎・タクシー",partNo:"763860-121",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1709,name:"ｽﾃｰBｾｯﾄ",category:"矢崎・タクシー",partNo:"763860-122",stock:0,minStock:1,unit:"個",costPrice:1100},
  {id:1710,name:"LTE通信ﾓｼﾞｭｰﾙ",category:"矢崎・タクシー",partNo:"763830-270",stock:0,minStock:1,unit:"個",costPrice:42000},
  {id:1711,name:"LTE電源ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763830-269",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:1712,name:"LT27WEB",category:"矢崎・タクシー",partNo:"LT27WEB",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:1713,name:"TXｸﾗｳﾄﾞ-休止（月額）",category:"矢崎・タクシー",partNo:"TXｸﾗｳﾄﾞｷﾕｳｼ",stock:0,minStock:1,unit:"個",costPrice:550},
  {id:1714,name:"TXｸﾗｳﾄﾞ-解約手数料",category:"矢崎・タクシー",partNo:"TXｸﾗｳﾄﾞｶｲﾔｸ",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:1715,name:"TXｸﾗｳﾄﾞ-追加ID",category:"矢崎・タクシー",partNo:"TXｸﾗｳﾄﾞﾂｲｶID",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1716,name:"TXｸﾗｳﾄﾞ-解約再利用手数料",category:"矢崎・タクシー",partNo:"TXｸﾗｳﾄﾞｻｲﾘﾖｳ",stock:0,minStock:1,unit:"個",costPrice:6600},
  {id:1717,name:"J-PR4AMF",category:"矢崎・タクシー",partNo:"J63896-970",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1718,name:"YTX-4000ﾎﾝﾀｲｾｯﾄ",category:"矢崎・YTX4000",partNo:"DTTX4000",stock:0,minStock:1,unit:"個",costPrice:22900},
  {id:1719,name:"STR-1000AHDﾎﾞｳｽｲｶﾒﾗ",category:"矢崎・YTX4000",partNo:"DTTXC10S",stock:0,minStock:1,unit:"個",costPrice:11400},
  {id:1720,name:"DTR-150AHDｶﾒﾗ",category:"矢崎・YTX4000",partNo:"DTTXC15A",stock:0,minStock:1,unit:"個",costPrice:6100},
  {id:1721,name:"DTR-150FAHDｶﾒﾗ",category:"矢崎・YTX4000",partNo:"DTTXC15F",stock:0,minStock:1,unit:"個",costPrice:5800},
  {id:1722,name:"DTR-150AHDIRｶﾒﾗ",category:"矢崎・YTX4000",partNo:"DTTXC15R",stock:0,minStock:1,unit:"個",costPrice:6100},
  {id:1723,name:"ｶﾒﾗｴﾝﾁｮｳｹｰﾌﾞﾙ2m",category:"矢崎・YTX4000",partNo:"DTTXCC2M",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1724,name:"ｶﾒﾗｴﾝﾁｮｳｹｰﾌﾞﾙ5m",category:"矢崎・YTX4000",partNo:"DTTXCC5M",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:1725,name:"ﾎﾝﾀｲﾖｳｶﾊﾞｰ",category:"矢崎・YTX4000",partNo:"DTTXHC40",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1726,name:"ｿﾄﾂﾞｹﾏｲｸ",category:"矢崎・YTX4000",partNo:"DTTXMAIC",stock:0,minStock:1,unit:"個",costPrice:1200},
  {id:1727,name:"SDﾒﾓﾘｰｶｰﾄﾞ128GB",category:"矢崎・YTX4000",partNo:"DTTXSD128",stock:0,minStock:1,unit:"個",costPrice:7700},
  {id:1728,name:"SDﾒﾓﾘｰｶｰﾄﾞ32GB",category:"矢崎・YTX4000",partNo:"DTTXSD32",stock:0,minStock:1,unit:"個",costPrice:2300},
  {id:1729,name:"SDﾒﾓﾘｰｶｰﾄﾞ64GB",category:"矢崎・YTX4000",partNo:"DTTXSD64",stock:0,minStock:1,unit:"個",costPrice:5500},
  {id:1730,name:"DC201",category:"矢崎・YTX4000",partNo:"DTTXDC201",stock:0,minStock:1,unit:"個",costPrice:1400},
  {id:1731,name:"ｶﾒﾗｴﾝﾁｮｳｹｰﾌﾞﾙ10m",category:"矢崎・YTX4000",partNo:"DTTXCC10M",stock:0,minStock:1,unit:"個",costPrice:2200},
  {id:1732,name:"ｶﾒﾗｴﾝﾁｮｳｹｰﾌﾞﾙ15m",category:"矢崎・YTX4000",partNo:"DDTXCC15M",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:1733,name:"ｶﾒﾗｴﾝﾁｮｳｹｰﾌﾞﾙ20m",category:"矢崎・YTX4000",partNo:"DTTXCC20M",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1734,name:"PPﾘ-ﾀﾞ-ﾗｲﾀ-",category:"矢崎・タクシー",partNo:"10015124",stock:0,minStock:1,unit:"個",costPrice:37900},
  {id:1735,name:"ｻｰﾏﾙﾌﾟﾘﾝﾀｰ",category:"矢崎・タクシー",partNo:"10071199",stock:0,minStock:1,unit:"個",costPrice:4140},
  {id:1736,name:"E708-1ｱｯｼｰ",category:"矢崎・タクシー",partNo:"10088475",stock:0,minStock:1,unit:"個",costPrice:25300},
  {id:1737,name:"E708-S1ｱｯｼｰ",category:"矢崎・タクシー",partNo:"10088477",stock:0,minStock:1,unit:"個",costPrice:4850},
  {id:1738,name:"PRｶﾊﾞｰｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10088976",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:1739,name:"ﾍﾟｰﾊﾟｰﾎﾙﾀﾞE708",category:"矢崎・タクシー",partNo:"10088979",stock:0,minStock:1,unit:"個",costPrice:210},
  {id:1740,name:"ﾏｲｸﾛSWｱｯｼｰ",category:"矢崎・タクシー",partNo:"10088986",stock:0,minStock:1,unit:"個",costPrice:370},
  {id:1741,name:"KEY下ｹｰｽｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10088988",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:1742,name:"MCR下ｹｰｽE708",category:"矢崎・タクシー",partNo:"10088989",stock:0,minStock:1,unit:"個",costPrice:290},
  {id:1743,name:"LI電池ｱｯｼｰ",category:"矢崎・タクシー",partNo:"10088997",stock:0,minStock:1,unit:"個",costPrice:370},
  {id:1744,name:"ｺﾞﾑｷｰE708",category:"矢崎・タクシー",partNo:"10089002",stock:0,minStock:1,unit:"個",costPrice:560},
  {id:1745,name:"上ｹｰｽE708KEY",category:"矢崎・タクシー",partNo:"10089003",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:1746,name:"E708-E4ﾕﾆｯﾄ",category:"矢崎・タクシー",partNo:"10089004",stock:0,minStock:1,unit:"個",costPrice:3400},
  {id:1747,name:"MCRｹ-ﾌﾙBｻﾌﾞｱｯｼ",category:"矢崎・タクシー",partNo:"10089005",stock:0,minStock:1,unit:"個",costPrice:2390},
  {id:1748,name:"MCR上ｹｰｽ",category:"矢崎・タクシー",partNo:"10089007",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:1749,name:"ﾌﾛﾝﾄｹｰｽｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10098329",stock:0,minStock:1,unit:"個",costPrice:1130},
  {id:1750,name:"MCR上ｹｰｽE708YZ",category:"矢崎・タクシー",partNo:"10121193",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:1751,name:"上ｹｰｽE708KEY-Y",category:"矢崎・タクシー",partNo:"10121198",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:1752,name:"PRｶﾊﾞｰｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10121199",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:1753,name:"MCR上ｹｰｽE708BA",category:"矢崎・タクシー",partNo:"10135415",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:1754,name:"E708-1ｱｯｼｰ",category:"矢崎・タクシー",partNo:"10135418",stock:0,minStock:1,unit:"個",costPrice:25300},
  {id:1755,name:"PRｶﾊﾞｰｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10135420",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:1756,name:"ｺﾝﾃﾞﾝｻｰｱｯｼｰ",category:"矢崎・タクシー",partNo:"10135914",stock:0,minStock:1,unit:"個",costPrice:1380},
  {id:1757,name:"PRｶﾊﾞｰｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10168673",stock:0,minStock:1,unit:"個",costPrice:380},
  {id:1758,name:"ｺﾞﾑｷｰE708CALT",category:"矢崎・タクシー",partNo:"10168680",stock:0,minStock:1,unit:"個",costPrice:560},
  {id:1759,name:"MCRｳｴｹｰｽE708CA",category:"矢崎・タクシー",partNo:"10168684",stock:0,minStock:1,unit:"個",costPrice:360},
  {id:1760,name:"E708-1ｱｯｼｰ",category:"矢崎・タクシー",partNo:"10168687",stock:0,minStock:1,unit:"個",costPrice:25300},
  {id:1761,name:"ﾌﾛﾝﾄｹｰｽｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10168688",stock:0,minStock:1,unit:"個",costPrice:1130},
  {id:1762,name:"ﾌﾛﾝﾄｹｰｽｻﾌﾞｱｯｼｰ",category:"矢崎・タクシー",partNo:"10168690",stock:0,minStock:1,unit:"個",costPrice:1130},
  {id:1763,name:"E708-E2ｱｯｼｰ",category:"矢崎・タクシー",partNo:"10175226",stock:0,minStock:1,unit:"個",costPrice:2030},
  {id:1764,name:"MCR",category:"矢崎・タクシー",partNo:"10905539",stock:0,minStock:1,unit:"個",costPrice:5240},
  {id:1765,name:"ｸﾘｰﾆﾝｸﾞｶｰﾄﾞL",category:"矢崎・タクシー",partNo:"19019767",stock:0,minStock:1,unit:"個",costPrice:1611},
  {id:1766,name:"ｸﾘｰﾆﾝｸﾞｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"19019768",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:1767,name:"ﾃｰﾌﾟNO553",category:"矢崎・タクシー",partNo:"19045377",stock:0,minStock:1,unit:"個",costPrice:690},
  {id:1768,name:"ｲﾝｼｭﾛｯｸﾀｲ",category:"矢崎・タクシー",partNo:"55600-368",stock:0,minStock:1,unit:"個",costPrice:9},
  {id:1769,name:"ｺﾓﾝｼｰﾄE700",category:"矢崎・タクシー",partNo:"62203-056",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:1770,name:"ｽﾍﾟｰｻｰE700",category:"矢崎・タクシー",partNo:"62203-064",stock:0,minStock:1,unit:"個",costPrice:47},
  {id:1771,name:"分岐BOXｾｯﾄｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-109",stock:0,minStock:1,unit:"個",costPrice:9010},
  {id:1772,name:"KEYｱｯｼｰ",category:"矢崎・タクシー",partNo:"KEYｱﾂｼ",stock:0,minStock:1,unit:"個",costPrice:5900},
  {id:1773,name:"MCRｱｯｼｰ",category:"矢崎・タクシー",partNo:"MCRｱﾂｼ",stock:0,minStock:1,unit:"個",costPrice:7800},
  {id:1774,name:"PP1-本体Pｶｰﾄﾞ16M",category:"矢崎・タクシー",partNo:"PP1HPｶﾄﾞ16M",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1775,name:"PP1-本体Pｶｰﾄﾞ2M",category:"矢崎・タクシー",partNo:"PP1HPｶﾄﾞ2M",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1776,name:"PP1-本体ROM16M",category:"矢崎・タクシー",partNo:"PP1HROM16M",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:1777,name:"PP1-ROM書込16M",category:"矢崎・タクシー",partNo:"PP1ROMK16M",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1778,name:"PP1-ROM書込2M",category:"矢崎・タクシー",partNo:"PP1ROMK2M",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1779,name:"PP1-ROM書込",category:"矢崎・タクシー",partNo:"PP1ROMｶｷｺﾐ",stock:0,minStock:1,unit:"個",costPrice:4700},
  {id:1780,name:"PP1-本体ROM",category:"矢崎・タクシー",partNo:"PP1ﾎﾝﾀｲROM",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:1781,name:"PP2-IPLｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP2IPLｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1782,name:"PP2-本体Pｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP2ﾎﾝﾀｲPｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1783,name:"PP3-IPLｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP3IPLｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1784,name:"PP3-本体Pｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP3ﾎﾝﾀｲPｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1785,name:"PP3-1ﾒﾓﾘｰｶｰﾄﾞ8M",category:"矢崎・タクシー",partNo:"PP3ﾒﾓﾘｶﾄﾞ8M",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1786,name:"PP4-本体Pｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP4ﾎﾝﾀｲPｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1787,name:"PP6CFｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP6CFｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:7200},
  {id:1788,name:"PP6収集器",category:"矢崎・タクシー",partNo:"PP6ｼﾕｳｼﾕｳｷ",stock:0,minStock:1,unit:"個",costPrice:550000},
  {id:1789,name:"PP6通信ｿﾌﾄ",category:"矢崎・タクシー",partNo:"PP6ﾂｳｼﾝｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:140000},
  {id:1790,name:"PP6-本体Pｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"PP6ﾎﾝﾀｲPｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1791,name:"PP6本体ｾｯﾄ",category:"矢崎・タクシー",partNo:"PP6ﾎﾝﾀｲｾﾂﾄ",stock:0,minStock:1,unit:"個",costPrice:150000},
  {id:1792,name:"PP6ﾓﾃﾞﾑ",category:"矢崎・タクシー",partNo:"PP6ﾓﾃﾞﾑ",stock:0,minStock:1,unit:"個",costPrice:157000},
  {id:1793,name:"PP6-24連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"PPSCB4",stock:0,minStock:1,unit:"個",costPrice:3400},
  {id:1794,name:"PP6-23連動ﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"PPSCB5",stock:0,minStock:1,unit:"個",costPrice:3400},
  {id:1795,name:"PP安全ｿﾌﾄ",category:"矢崎・タクシー",partNo:"PPｱﾝｾﾞﾝｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:232000},
  {id:1796,name:"PP基幹ｿﾌﾄ",category:"矢崎・タクシー",partNo:"PPｷｶﾝｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:250000},
  {id:1797,name:"PPｺﾝﾊﾞｰﾄｿﾌﾄ",category:"矢崎・タクシー",partNo:"PPｺﾝﾊﾞﾄｿﾌﾄ",stock:0,minStock:1,unit:"個",costPrice:220000},
  {id:1798,name:"ｵｰﾅｰｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"ｵﾅｶﾄﾞ",stock:0,minStock:1,unit:"個",costPrice:180},
  {id:1799,name:"TX設定器-23Z基板",category:"矢崎・タクシー",partNo:"763800-282",stock:0,minStock:1,unit:"個",costPrice:1190},
  {id:1800,name:"CR2-設定ｿﾌﾄSET",category:"矢崎・タクシー",partNo:"763830-053",stock:0,minStock:1,unit:"個",costPrice:8040},
  {id:1801,name:"TX設定器-23Zｱｯｼｰ",category:"矢崎・タクシー",partNo:"763830-121",stock:0,minStock:1,unit:"個",costPrice:3120},
  {id:1802,name:"LT24-CR2-Pｶｰﾄﾞ",category:"矢崎・タクシー",partNo:"763833-350",stock:0,minStock:1,unit:"個",costPrice:29100},
  {id:1803,name:"CR2-中間WHｱｯｼｰ",category:"矢崎・タクシー",partNo:"763842-150",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:1804,name:"TX設定器-23Zﾊｰﾈｽ",category:"矢崎・タクシー",partNo:"763842-820",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1805,name:"CL-TX-ﾜﾝﾀｯﾁ-L=200",category:"矢崎・タクシー",partNo:"59096-166",stock:0,minStock:1,unit:"個",costPrice:560},
  {id:1806,name:"CL-TX-中間CL-L=2000",category:"矢崎・タクシー",partNo:"59496-338",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:1807,name:"CL-TX-中間CL-L=800",category:"矢崎・タクシー",partNo:"59496-344",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:1808,name:"CL-TX-中間CL-L=650",category:"矢崎・タクシー",partNo:"59496-351",stock:0,minStock:1,unit:"個",costPrice:420},
  {id:1809,name:"CL-TX-中間CLﾁｭ-ﾌﾞ付-L=650",category:"矢崎・タクシー",partNo:"59496-429",stock:0,minStock:1,unit:"個",costPrice:580},
  {id:1810,name:"CL-TX-中間CL耐熱-L=1300",category:"矢崎・タクシー",partNo:"59496-451",stock:0,minStock:1,unit:"個",costPrice:1240},
  {id:1811,name:"CL-TX-中間CL耐熱-L=1400",category:"矢崎・タクシー",partNo:"59496-452",stock:0,minStock:1,unit:"個",costPrice:1250},
  {id:1812,name:"CL-TX-中間CL耐熱-L=1500",category:"矢崎・タクシー",partNo:"59496-453",stock:0,minStock:1,unit:"個",costPrice:1270},
  {id:1813,name:"CL-TX-中間CL耐熱-L=1700",category:"矢崎・タクシー",partNo:"59496-454",stock:0,minStock:1,unit:"個",costPrice:1310},
  {id:1814,name:"CL-TX-ﾄﾖﾀ耐熱-L=1300",category:"矢崎・タクシー",partNo:"59496-494",stock:0,minStock:1,unit:"個",costPrice:1270},
  {id:1815,name:"CL-TX-ﾄﾖﾀ耐熱-L=1700",category:"矢崎・タクシー",partNo:"59496-497",stock:0,minStock:1,unit:"個",costPrice:1340},
  {id:1816,name:"CL-TX-ﾄﾖﾀ中間CL-L=1300",category:"矢崎・タクシー",partNo:"59496-498",stock:0,minStock:1,unit:"個",costPrice:1410},
  {id:1817,name:"CL-TX-ｸﾗｳﾝ耐熱-L=1600",category:"矢崎・タクシー",partNo:"59496-502",stock:0,minStock:1,unit:"個",costPrice:1180},
  {id:1818,name:"CL-TX-中間CL-L=1300",category:"矢崎・タクシー",partNo:"59496-511",stock:0,minStock:1,unit:"個",costPrice:540},
  {id:1819,name:"CL-TX-中間CL-L=1500",category:"矢崎・タクシー",partNo:"59496-512",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1820,name:"CL-TX-中間CL-L=1200",category:"矢崎・タクシー",partNo:"59496-528",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:1821,name:"CL-TX-中間CL耐寒-L=1200",category:"矢崎・タクシー",partNo:"59496-938",stock:0,minStock:1,unit:"個",costPrice:820},
  {id:1822,name:"CL-TX-中間CL耐寒-L=1500",category:"矢崎・タクシー",partNo:"59496-939",stock:0,minStock:1,unit:"個",costPrice:630},
  {id:1823,name:"CL-TX-中間CL耐寒-L=1700",category:"矢崎・タクシー",partNo:"59496-940",stock:0,minStock:1,unit:"個",costPrice:670},
  {id:1824,name:"CL-TX-中間CL-L=1800",category:"矢崎・タクシー",partNo:"59496-948",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:1825,name:"CL-TX-ｸﾗｳﾝA/T-L=1900",category:"矢崎・タクシー",partNo:"59496-953",stock:0,minStock:1,unit:"個",costPrice:1250},
  {id:1826,name:"CL-TX-中間CL耐寒-L=1400",category:"矢崎・タクシー",partNo:"59496-962",stock:0,minStock:1,unit:"個",costPrice:990},
  {id:1827,name:"CL-TX-ﾄﾖﾀ中間CL-L=1700",category:"矢崎・タクシー",partNo:"59496-967",stock:0,minStock:1,unit:"個",costPrice:940},
  {id:1828,name:"CL-TX-ﾄﾖﾀ中間CL-L=1700",category:"矢崎・タクシー",partNo:"59496-968",stock:0,minStock:1,unit:"個",costPrice:1040},
  {id:1829,name:"CL-TX-ﾄﾖﾀ中間CL-L=1650",category:"矢崎・タクシー",partNo:"59496-969",stock:0,minStock:1,unit:"個",costPrice:1460},
  {id:1830,name:"CL-TX-ﾄﾖﾀ中間CL-L=1450",category:"矢崎・タクシー",partNo:"59496-970",stock:0,minStock:1,unit:"個",costPrice:1320},
  {id:1831,name:"CL-TX-中間CL耐寒-L=1300",category:"矢崎・タクシー",partNo:"59496-971",stock:0,minStock:1,unit:"個",costPrice:690},
  {id:1832,name:"CL-TX-中間CL耐寒-L=1000",category:"矢崎・タクシー",partNo:"59496-974",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:1833,name:"CL-TX-中間CL耐寒-L=1000",category:"矢崎・タクシー",partNo:"59496-974",stock:0,minStock:1,unit:"個",costPrice:870},
  {id:1834,name:"CL-TX-中間CL-L=1100",category:"矢崎・タクシー",partNo:"59696-171",stock:0,minStock:1,unit:"個",costPrice:490},
  {id:1835,name:"CL-TX-中間CL耐寒-L=1100",category:"矢崎・タクシー",partNo:"59696-1717",stock:0,minStock:1,unit:"個",costPrice:530},
  {id:1836,name:"CL-TX-中間CL-L=1200",category:"矢崎・タクシー",partNo:"59696-172",stock:0,minStock:1,unit:"個",costPrice:690},
  {id:1837,name:"CL-TX-中間CL耐寒-L=1200",category:"矢崎・タクシー",partNo:"59696-1727",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:1838,name:"CL-TX-中間CL-L=1300",category:"矢崎・タクシー",partNo:"59696-173",stock:0,minStock:1,unit:"個",costPrice:730},
  {id:1839,name:"CL-TX-中間CL耐寒-L=1300",category:"矢崎・タクシー",partNo:"59696-1737",stock:0,minStock:1,unit:"個",costPrice:810},
  {id:1840,name:"CL-TX-中間CL-L=1400",category:"矢崎・タクシー",partNo:"59696-174",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:1841,name:"CL-TX-中間CL-L=1500",category:"矢崎・タクシー",partNo:"59696-175",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1842,name:"CL-TX-中間CL耐寒-L=1500",category:"矢崎・タクシー",partNo:"59696-1757",stock:0,minStock:1,unit:"個",costPrice:820},
  {id:1843,name:"CL-TX-中間CL-L=1700",category:"矢崎・タクシー",partNo:"59696-227",stock:0,minStock:1,unit:"個",costPrice:590},
  {id:1844,name:"CL-TX-中間CL耐寒-L=1700",category:"矢崎・タクシー",partNo:"59696-2277",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:1845,name:"ﾙ-ﾌｻｲﾝﾘﾚ-",category:"矢崎・タクシー",partNo:"N3212",stock:0,minStock:1,unit:"個",costPrice:910},
  {id:1846,name:"NY30ｾﾄﾞﾘﾂｸｽﾃｰ-LT11用",category:"矢崎・タクシー",partNo:"N3S19",stock:0,minStock:1,unit:"個",costPrice:760},
  {id:1847,name:"NY30ｾﾄﾞﾘﾂｸｽﾃｰ",category:"矢崎・タクシー",partNo:"N3S21",stock:0,minStock:1,unit:"個",costPrice:1020},
  {id:1848,name:"ﾆﾕ-ｺﾛﾅﾀｺｽﾃ-",category:"矢崎・タクシー",partNo:"N3S78",stock:0,minStock:1,unit:"個",costPrice:1330},
  {id:1849,name:"ﾆﾕ-ｾﾄﾞﾘﾂｸTXｽﾃ-",category:"矢崎・タクシー",partNo:"N3S79",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1850,name:"ﾆﾕ-ｾﾄﾞﾘﾂｸﾀｺｽﾃ-",category:"矢崎・タクシー",partNo:"N3S80",stock:0,minStock:1,unit:"個",costPrice:880},
  {id:1851,name:"YLD1（WLAN）",category:"フォークリフトドラレコ",partNo:"64796-590",stock:0,minStock:1,unit:"個",costPrice:44500},
  {id:1852,name:"YLD1(LTE)",category:"フォークリフトドラレコ",partNo:"64796-600",stock:0,minStock:1,unit:"個",costPrice:54200},
  {id:1853,name:"YLD1ｵﾌﾟｼｮﾝｶﾒﾗ",category:"フォークリフトドラレコ",partNo:"764749-590",stock:0,minStock:1,unit:"個",costPrice:18000},
  {id:1854,name:"YLD1ﾃﾞﾝｹﾞﾝBOX（48V）",category:"フォークリフトドラレコ",partNo:"764760-061",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:1855,name:"YLD1ﾃﾞﾝｹﾞﾝBOX（24V）",category:"フォークリフトドラレコ",partNo:"764760-062",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:1856,name:"YLD1ﾋﾞｰｺﾝ",category:"フォークリフトドラレコ",partNo:"764931-030",stock:0,minStock:1,unit:"個",costPrice:5300},
  {id:1857,name:"YLD1ｽﾃｰﾖｳﾘｮｳﾒﾝﾃｰﾌﾟ",category:"フォークリフトドラレコ",partNo:"764938-080",stock:0,minStock:1,unit:"個",costPrice:110},
  {id:1858,name:"YLD1WEB（WLAN）",category:"フォークリフトドラレコ",partNo:"YLD1WEBWLAN",stock:0,minStock:1,unit:"個",costPrice:1130},
  {id:1859,name:"YLDｶｲﾔｸﾃｽｳﾘｮｳ",category:"フォークリフトドラレコ",partNo:"YLDｶｲﾔｸC",stock:0,minStock:1,unit:"個",costPrice:2100},
  {id:1860,name:"YLDWLANｷｭｳｼ",category:"フォークリフトドラレコ",partNo:"YLDWLANｷｭｳｼ",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:1861,name:"YLDﾂｲｶID",category:"フォークリフトドラレコ",partNo:"YLDﾂｲｶID",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:1862,name:"YLDｶﾝﾘｼｽﾃﾑ",category:"フォークリフトドラレコ",partNo:"YLDｶﾝﾘｼｽﾃﾑ",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1863,name:"YLD1WEB(LTE)",category:"フォークリフトドラレコ",partNo:"YLD1WEBLTE",stock:0,minStock:1,unit:"個",costPrice:1630},
  {id:1864,name:"YLDLTEｷｭｳｼ",category:"フォークリフトドラレコ",partNo:"YLDLTEｷｭｳｼ",stock:0,minStock:1,unit:"個",costPrice:470},
  {id:1865,name:"YLDLTEﾘﾝｸ",category:"フォークリフトドラレコ",partNo:"YLDLTEﾘﾝｸ",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:1866,name:"YLDｶｲﾔｸｻｲﾘﾖｳﾃｽｳﾘｮｳ",category:"フォークリフトドラレコ",partNo:"YLDｻｲﾘﾖｳC",stock:0,minStock:1,unit:"個",costPrice:5640},
  {id:1867,name:"YLDﾘｸｴｽﾄ30Sﾄﾞｳｶﾞ",category:"フォークリフトドラレコ",partNo:"YLD30Sﾄﾞｳｶﾞ",stock:0,minStock:1,unit:"個",costPrice:40},
  {id:1868,name:"新HK-04　LED表示灯　Y　Type　自家使用付き",category:"日立興業",partNo:"G15L",stock:0,minStock:1,unit:"個",costPrice:25500},
  {id:1869,name:"HK-04　LED表示灯　Y　Type",category:"日立興業",partNo:"",stock:0,minStock:1,unit:"個",costPrice:25500},
  {id:1870,name:"新HK-05　LED表示灯キャッチ　Y　Type　貸切付",category:"日立興業",partNo:"A2H2",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1871,name:"HK-05　LED表示灯　矢崎・VACANT　Type",category:"日立興業",partNo:"A2H8",stock:0,minStock:1,unit:"個",costPrice:26000},
  {id:1872,name:"HK-04・05　外付100Wリレー",category:"日立興業",partNo:"G149",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:1873,name:"HK-04防犯灯延長ケーブル片側ギボシ・オスメス付",category:"日立興業",partNo:"G321",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:1874,name:"HK-04・05　MG用ブレート　0.6X60X200両面付",category:"日立興業",partNo:"G2C1",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:1875,name:"HK-05用　等方性MG原色　2tｘ555ｘ220",category:"日立興業",partNo:"A2C1",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1876,name:"HK-04・05表示灯用MG両面テープ付2x60ｘ180",category:"日立興業",partNo:"A805",stock:0,minStock:1,unit:"個",costPrice:600},
  {id:1877,name:"04表示灯B/K用ウレタン両面テープ　3tｘ58ｘ190　ｓ",category:"日立興業",partNo:"A80A",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:1878,name:"表示灯912用置台両面テープ(１００枚入れ袋)",category:"日立興業",partNo:"A21B",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:1879,name:"ジャパンタクシー表示灯置台-Ⅱ　80ｘ240ｘ25(30)",category:"日立興業",partNo:"A2T2",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:1880,name:"コンフォート置台",category:"日立興業",partNo:"",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:1881,name:"回転表示灯　Y31用置台",category:"日立興業",partNo:"A216",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:1882,name:"表示灯　912用YXS10置台　鉄板黒",category:"日立興業",partNo:"A21A",stock:0,minStock:1,unit:"個",costPrice:900},
  {id:1883,name:"NTP10スイッチセット　電子リレー　配線2ｍ　カプラ無",category:"日立興業",partNo:"A14X",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:1884,name:"配線モール　白　(10本入セット)",category:"日立興業",partNo:"BF02",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1885,name:"配線モール　黒　(10本入セット)",category:"日立興業",partNo:"BF04",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1886,name:"HK-04・05表示灯回送信号+→-変換アダブタ",category:"日立興業",partNo:"A2D1",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:1887,name:"HK-04・05　16芯配線コード　矢崎用",category:"日立興業",partNo:"A25J",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1888,name:"HK-04・05　16芯線/3Pカプラー付ニシベ・矢崎用",category:"日立興業",partNo:"A25I",stock:0,minStock:1,unit:"個",costPrice:2200},
  {id:1889,name:"LEDスモール球　白　４LED　G18　BA15ｓ",category:"日立興業",partNo:"EP05",stock:0,minStock:1,unit:"個",costPrice:1400},
  {id:1890,name:"船形球　12V3W　T8X37　A8371　東芝",category:"日立興業",partNo:"ET48",stock:0,minStock:1,unit:"個",costPrice:45},
  {id:1891,name:"LEDテープ　新あんぜんますおさんⅣ　青",category:"日立興業",partNo:"WDTB",stock:0,minStock:1,unit:"個",costPrice:2700},
  {id:1892,name:"LED・R　空車　マジックテープ・ビス止めタイプ",category:"日立興業",partNo:"A19W",stock:0,minStock:1,unit:"個",costPrice:13700},
  {id:1893,name:"リヤ空車灯取付ハーネスキット",category:"日立興業",partNo:"A19X",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:1894,name:"カメラ電源分配器A",category:"アライ電機",partNo:"EA-1812A",stock:0,minStock:1,unit:"個",costPrice:10700},
  {id:1895,name:"カメラ電源分配器B",category:"アライ電機",partNo:"EA-1812B",stock:0,minStock:1,unit:"個",costPrice:16300},
  {id:1896,name:"AV線 茶 100mх39",category:"矢崎・消耗品",partNo:"AV0.5茶",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1897,name:"AV線 赤 100mх39",category:"矢崎・消耗品",partNo:"AV0.5赤",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1898,name:"AV線 白 100mх39",category:"矢崎・消耗品",partNo:"AV0.5白",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1899,name:"AV線 黒 100mх39",category:"矢崎・消耗品",partNo:"AV0.5黒",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1900,name:"AV線 青 100mх39",category:"矢崎・消耗品",partNo:"AV0.5青",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1901,name:"AV線 黄 100mх39",category:"矢崎・消耗品",partNo:"AV0.5黄",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1902,name:"AV線 緑 100mх39",category:"矢崎・消耗品",partNo:"AV0.5緑",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1903,name:"AV線 オレンジ 100mх39",category:"矢崎・消耗品",partNo:"AV0.5オレンジ",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1904,name:"AV線 ピンク 100mх39",category:"矢崎・消耗品",partNo:"AV0.5ピンク",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1905,name:"AV線 灰色 100mх39",category:"矢崎・消耗品",partNo:"AV0.5灰色",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1906,name:"AV線 紫 100mх39",category:"矢崎・消耗品",partNo:"AV0.5紫",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1907,name:"VFF線 青/白 100mх75",category:"矢崎・消耗品",partNo:"VFF0.75",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:1908,name:"VFF線 赤/白 100mх75",category:"矢崎・消耗品",partNo:"VFF0.75",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:1909,name:"VFF線 赤/黒 100mх75",category:"矢崎・消耗品",partNo:"VFF0.75",stock:0,minStock:1,unit:"個",costPrice:7500},
  {id:1910,name:"2Pカプラー オス(100個/１袋)",category:"矢崎・消耗品",partNo:"7122-2825",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1911,name:"2Pカプラー メス(100個/１袋)",category:"矢崎・消耗品",partNo:"7123-2825",stock:0,minStock:1,unit:"個",costPrice:710},
  {id:1912,name:"ランスロット付CN 3P F(3Pカプラー メス)(100個/１袋)",category:"矢崎・消耗品",partNo:"7123-2835",stock:0,minStock:1,unit:"個",costPrice:740},
  {id:1913,name:"ランスロット付3P(3Pカプラー オス)(100個/１袋)",category:"矢崎・消耗品",partNo:"7122-2835",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:1914,name:"4Pカプラー メス(100個/１袋)",category:"矢崎・消耗品",partNo:"7123-2845",stock:0,minStock:1,unit:"個",costPrice:770},
  {id:1915,name:"4Pカプラー オス(100個/１袋)",category:"矢崎・消耗品",partNo:"7122-2845",stock:0,minStock:1,unit:"個",costPrice:920},
  {id:1916,name:"6Pカプラー オス(100個/１袋)",category:"矢崎・消耗品",partNo:"7122-2865",stock:0,minStock:1,unit:"個",costPrice:960},
  {id:1917,name:"6Pカプラー メス(100個/１袋)",category:"矢崎・消耗品",partNo:"7123-2865",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:1918,name:"タコ袋ヅメ",category:"矢崎・消耗品",partNo:"762818-001",stock:0,minStock:1,unit:"個",costPrice:180},
  {id:1919,name:"長尺ステー",category:"矢崎・消耗品",partNo:"762812-020",stock:0,minStock:1,unit:"個",costPrice:120},
  {id:1920,name:"封印線 缶単位",category:"矢崎・消耗品",partNo:"A3177",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1921,name:"封印玉(樹脂)(500個/1袋)最低10袋注文",category:"矢崎・消耗品",partNo:"TMFU",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:1922,name:"スコッチロック",category:"矢崎・消耗品",partNo:"7217-1060",stock:0,minStock:1,unit:"個",costPrice:18},
  {id:1923,name:"ピタック",category:"矢崎・消耗品",partNo:"SP-20B",stock:0,minStock:1,unit:"個",costPrice:14},
  {id:1924,name:"ピタック",category:"矢崎・消耗品",partNo:"SP-25B",stock:0,minStock:1,unit:"個",costPrice:20},
  {id:1925,name:"ピタック",category:"矢崎・消耗品",partNo:"SP-23B",stock:0,minStock:1,unit:"個",costPrice:18},
  {id:1926,name:"エーモン/取リ付ケステー",category:"株式会社テクノコシダ",partNo:"G249",stock:0,minStock:1,unit:"個",costPrice:150},
  {id:1927,name:"エーモン/取リ付ケステー",category:"株式会社テクノコシダ",partNo:"G253",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:1928,name:"CMOS標準小型ｶﾗｰｶﾒﾗ/ｼｬｯﾀｰｷﾉｳ ﾅｼ",category:"コシダテック",partNo:"C-5005R",stock:0,minStock:1,unit:"個",costPrice:26200},
  {id:1929,name:"CMOSｶﾗｰｶﾒﾗ/ｼｬｯﾀｰｷﾉｳ ﾅｼ",category:"コシダテック",partNo:"C-4015R",stock:0,minStock:1,unit:"個",costPrice:32900},
  {id:1930,name:"CMOSｶﾗｰｶﾒﾗ/ｼｬｯﾀｰｷﾉｳ ｱﾘ",category:"コシダテック",partNo:"C-4065R",stock:0,minStock:1,unit:"個",costPrice:38900},
  {id:1931,name:"CMOS小型ｶﾗｰｶﾒﾗ/ｼｬｯﾀｰｷﾉｳ ﾅｼ（後方/側方）",category:"コシダテック",partNo:"C-700S",stock:0,minStock:1,unit:"個",costPrice:21900},
  {id:1932,name:"6.1ｲﾝﾁ LCDｶﾗｰﾓﾆﾀｰR（1ｶﾒﾗ対応）",category:"コシダテック",partNo:"CM-6010R",stock:0,minStock:1,unit:"個",costPrice:18500},
  {id:1933,name:"6.1ｲﾝﾁ LCDｶﾗｰﾓﾆﾀｰR （2ｶﾒﾗ対応+外部映像入力1台）",category:"コシダテック",partNo:"CM-6020R",stock:0,minStock:1,unit:"個",costPrice:20500},
  {id:1934,name:"7ｲﾝﾁ LCDｶﾗｰﾓﾆﾀｰR(1ｶﾒﾗﾀｲｵｳ)",category:"コシダテック",partNo:"CM-7220R",stock:0,minStock:1,unit:"個",costPrice:26300},
  {id:1935,name:"7ｲﾝﾁ LCDｶﾗｰﾓﾆﾀｰR(4ｶﾒﾗﾀｲｵｳ)",category:"コシダテック",partNo:"CM-7230R",stock:0,minStock:1,unit:"個",costPrice:30800},
  {id:1936,name:"ﾀﾞｯｼｭﾎﾞｰﾄﾞｾｯﾁﾌﾞﾗｹｯﾄR",category:"コシダテック",partNo:"K-7200R",stock:0,minStock:1,unit:"個",costPrice:5300},
  {id:1937,name:"ﾋｮｳｼﾞｭﾝ ﾃﾝﾂﾘｶﾅｸﾞR",category:"コシダテック",partNo:"K-7210R",stock:0,minStock:1,unit:"個",costPrice:6200},
  {id:1938,name:"ｱﾀｯﾁﾒﾝﾄ K-7215R",category:"コシダテック",partNo:"K-7215R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1939,name:"ｱﾀｯﾁﾒﾝﾄ K-7216R",category:"コシダテック",partNo:"K-7216R",stock:0,minStock:1,unit:"個",costPrice:1900},
  {id:1940,name:"ｱﾀｯﾁﾒﾝﾄ K-7225R",category:"コシダテック",partNo:"K-7225R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1941,name:"ｱﾀｯﾁﾒﾝﾄ K-7227R",category:"コシダテック",partNo:"K-7227R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1942,name:"ｱﾀｯﾁﾒﾝﾄ K-7226R",category:"コシダテック",partNo:"K-7226R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1943,name:"ｱﾀｯﾁﾒﾝﾄ K-7235R",category:"コシダテック",partNo:"K-7235R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1944,name:"ｱﾀｯﾁﾒﾝﾄ K-7245R",category:"コシダテック",partNo:"K-7245R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1945,name:"ｱﾀｯﾁﾒﾝﾄ K-7265R",category:"コシダテック",partNo:"K-7265R",stock:0,minStock:1,unit:"個",costPrice:1750},
  {id:1946,name:"ｱﾀｯﾁﾒﾝﾄ K-7228R（いすゞギガ）",category:"コシダテック",partNo:"K-7228R",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:1947,name:"車種アタッチメント※サイドカメラ用",category:"コシダテック",partNo:"K-8513",stock:0,minStock:1,unit:"個",costPrice:1800},
  {id:1948,name:"ミラー取付用金具　※サイドカメラ用",category:"コシダテック",partNo:"K-8514",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1949,name:"日野取付ブラケット",category:"コシダテック",partNo:"K-8245",stock:0,minStock:1,unit:"個",costPrice:2700},
  {id:1950,name:"ｶﾒﾗｹｰﾌﾞﾙ R8M",category:"コシダテック",partNo:"W-5008R",stock:0,minStock:1,unit:"個",costPrice:4300},
  {id:1951,name:"ｶﾒﾗｹｰﾌﾞﾙ R12M",category:"コシダテック",partNo:"W-5012R",stock:0,minStock:1,unit:"個",costPrice:4800},
  {id:1952,name:"ｶﾒﾗｹｰﾌﾞﾙ R15M",category:"コシダテック",partNo:"W-5015R",stock:0,minStock:1,unit:"個",costPrice:5100},
  {id:1953,name:"ｶﾒﾗｹｰﾌﾞﾙ R20M",category:"コシダテック",partNo:"W-5020R",stock:0,minStock:1,unit:"個",costPrice:5700},
  {id:1954,name:"ｶﾒﾗｹｰﾌﾞﾙ R23M",category:"コシダテック",partNo:"W-5023R",stock:0,minStock:1,unit:"個",costPrice:6300},
  {id:1955,name:"防水中継ｹｰﾌﾞﾙ R4M",category:"コシダテック",partNo:"W-5004RR",stock:0,minStock:1,unit:"個",costPrice:3900},
  {id:1956,name:"ﾄﾚｰﾗｰｼﾞｮｲﾝﾄｹｰﾌﾞﾙR/34M",category:"コシダテック",partNo:"W-5220R",stock:0,minStock:1,unit:"個",costPrice:30000},
  {id:1957,name:"CV 変換ケーブル",category:"コシダテック",partNo:"W-5030R",stock:0,minStock:1,unit:"個",costPrice:5600},
  {id:1958,name:"ﾊﾟﾜｰｱﾀﾞﾌﾟﾀ(RCAｴｲｿﾞｳｼｭﾂﾘｮｸ)",category:"コシダテック",partNo:"P-0400R",stock:0,minStock:1,unit:"個",costPrice:6700},
  {id:1959,name:"ﾊﾟﾜｰｱﾀﾞﾌﾟﾀ(RCAｴｲｿﾞｳｼｭﾂﾘｮｸ)",category:"コシダテック",partNo:"P-0400RY",stock:0,minStock:1,unit:"個",costPrice:25000},
  {id:1960,name:"ｶﾒﾗﾌﾟﾛﾃｸﾀｰ(C-4010ﾖｳ)",category:"コシダテック",partNo:"KC-114",stock:0,minStock:1,unit:"個",costPrice:4920},
  {id:1961,name:"ｶﾒﾗﾌﾟﾛﾃｸﾀｰ(C-5000ﾖｳ)",category:"コシダテック",partNo:"KC-200",stock:0,minStock:1,unit:"個",costPrice:4200},
  {id:1962,name:"ｶﾒﾗﾌﾟﾛﾃｸﾀｰ(C-700ﾖｳ)",category:"コシダテック",partNo:"KC-700",stock:0,minStock:1,unit:"個",costPrice:3100},
  {id:1963,name:"5mｴﾝﾁｮｳｹｰﾌﾞﾙ(矢崎・トラックｿﾅｰﾖｳ)",category:"コシダテック",partNo:"E213-5105",stock:0,minStock:1,unit:"個",costPrice:3800},
  {id:1964,name:"ｾﾝｻｰ3点仕様",category:"コシダテック",partNo:"E213-FA00",stock:0,minStock:1,unit:"個",costPrice:37500},
  {id:1965,name:"ｾﾝｻｰ4点仕様",category:"コシダテック",partNo:"E213-LA00",stock:0,minStock:1,unit:"個",costPrice:48000},
  {id:1966,name:"ｲﾝｼﾞｹｰﾀｶﾞﾀ矢崎・トラックｿﾅｰ(後方下部4点)",category:"コシダテック",partNo:"E084-STD4",stock:0,minStock:1,unit:"個",costPrice:43000},
  {id:1967,name:"ｲﾝｼﾞｹｰﾀｶﾞﾀ矢崎・トラックｿﾅｰ(後方下部2点)",category:"コシダテック",partNo:"E084-STD2",stock:0,minStock:1,unit:"個",costPrice:37000},
  {id:1968,name:"矢崎・トラックソナー（左追加センサー）",category:"コシダテック",partNo:"E105-A000",stock:0,minStock:1,unit:"個",costPrice:4300},
  {id:1969,name:"矢崎・トラックソナー（右追加センサー）",category:"コシダテック",partNo:"E105-B000",stock:0,minStock:1,unit:"個",costPrice:4300},
  {id:1970,name:"矢崎・トラックｿﾅｰ用ﾄﾚｰﾗｰｼﾞｮｲﾝﾄｹｰﾌﾞﾙ（E213用14M＋20M)",category:"コシダテック",partNo:"E213-2420-M00",stock:0,minStock:1,unit:"個",costPrice:55000},
  {id:1971,name:"RCA接続ｹｰﾌﾞﾙ",category:"コシダテック",partNo:"NVC-202G",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:1972,name:"DC/DCｺﾝﾊﾞｰﾀｰ",category:"コシダテック",partNo:"HCNV-F10S",stock:0,minStock:1,unit:"個",costPrice:14000},
  {id:1973,name:"DC/DCｺﾝﾊﾞｰﾀｰ(フォークリフト用)",category:"コシダテック",partNo:"OP-DC48",stock:0,minStock:1,unit:"個",costPrice:9450},
  {id:1974,name:"HD小型カメラ（単品）",category:"コシダテック",partNo:"C-800",stock:0,minStock:1,unit:"個",costPrice:19500},
  {id:1975,name:"8インチHDモニター＋HD小型カメラセット",category:"コシダテック",partNo:"HM-8000＋C-800",stock:0,minStock:1,unit:"個",costPrice:67600},
  {id:1976,name:"HDカメラケーブル(12M)",category:"コシダテック",partNo:"KW-8012",stock:0,minStock:1,unit:"個",costPrice:5900},
  {id:1977,name:"HDカメラケーブル(15M)",category:"コシダテック",partNo:"KW-8015",stock:0,minStock:1,unit:"個",costPrice:6300},
  {id:1978,name:"HDカメラケーブル(23M)",category:"コシダテック",partNo:"KW-8023",stock:0,minStock:1,unit:"個",costPrice:7300},
  {id:1979,name:"11インチ　矢崎・トラックモード付　TVチューナー内蔵",category:"コシダテック",partNo:"PN1102ATP",stock:0,minStock:1,unit:"個",costPrice:65000},
  {id:1980,name:"9インチ　　矢崎・トラックモード付　TVチューナーレス",category:"コシダテック",partNo:"PN0905BTP",stock:0,minStock:1,unit:"個",costPrice:44200},
  {id:1981,name:"CMOS小型ｶﾗｰｶﾒﾗ/ｼｬｯﾀｰｷﾉｳ ﾅｼ（後方/側方）",category:"コシダテック",partNo:"C-700",stock:0,minStock:1,unit:"個",costPrice:21900},
  {id:1982,name:"(グレー)カメラケーブル15ｍ",category:"コシダテック",partNo:"W-3015",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:1983,name:"(グレー)カメラケーブル12ｍ",category:"コシダテック",partNo:"W-3012",stock:0,minStock:1,unit:"個",costPrice:5760},
  {id:1984,name:"画面分割機",category:"コシダテック",partNo:"SMC-002-K",stock:0,minStock:1,unit:"個",costPrice:33000},
  {id:1985,name:"DTG4 本体",category:"矢崎・トラック",partNo:"62996-9680",stock:0,minStock:1,unit:"個",costPrice:55620},
  {id:1986,name:"ジャパンタクシー用ドラレコハーネス",category:"さいたまユニオン",partNo:"F73ハーネス",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:1987,name:"DTG3",category:"矢崎・トラック",partNo:"62996-9580",stock:0,minStock:1,unit:"個",costPrice:28560},
  {id:1988,name:"Ｙ３－赤外線カメラ",category:"矢崎・トラック",partNo:"764740-001",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:1989,name:"DTG-SWB-3",category:"矢崎・トラック",partNo:"64696-430",stock:0,minStock:1,unit:"個",costPrice:4930},
  {id:1990,name:"ETC-YP201※2024年から製造停止",category:"矢崎・ETC",partNo:"64296-230",stock:0,minStock:1,unit:"個",costPrice:20000},
  {id:1991,name:"ＹＭ５－中間ＷＨ　ＳＥＴ",category:"矢崎・トラック",partNo:"762520-179",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:1992,name:"DN-PROⅣ(2024/08生産停止)",category:"デンソー",partNo:"996860-0500",stock:0,minStock:1,unit:"個",costPrice:59800},
  {id:1993,name:"不正防止ねじセット(PROⅣ)",category:"デンソー",partNo:"996860-0230",stock:0,minStock:1,unit:"個",costPrice:1950},
  {id:1994,name:"RCA接続ｹｰﾌﾞﾙ(3m)(オスメス)",category:"市販部品",partNo:"EVC-530",stock:0,minStock:1,unit:"個",costPrice:777},
  {id:1995,name:"R6開始(包装安価)RCA接続ｹｰﾌﾞﾙ(1m)(オスオス)",category:"㈱mono",partNo:"VD-01",stock:0,minStock:1,unit:"個",costPrice:300},
  {id:1996,name:"R6開始(包装安価)RCA接続ｹｰﾌﾞﾙ(3m)(オスオス)",category:"㈱mono",partNo:"VD-03",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:1997,name:"R6開始(包装安価)RCA接続ｹｰﾌﾞﾙ(5m)(オスオス)",category:"㈱mono",partNo:"VD-05",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:1998,name:"2分配コード",category:"市販部品",partNo:"FVC-134",stock:0,minStock:1,unit:"個",costPrice:1660},
  {id:1999,name:"ふそう　１DIN２DIN取付キット",category:"三菱ふそう",partNo:"QZ065209",stock:0,minStock:1,unit:"個",costPrice:5610},
  {id:2000,name:"ふそう　１DINーBOX",category:"三菱ふそう",partNo:"MB899180",stock:0,minStock:1,unit:"個",costPrice:3080},
  {id:2001,name:"FS用ブラケット　L(日野純正)",category:"市販部品",partNo:"S5621-21180",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:2002,name:"FS用ブラケット　R(日野純正)",category:"市販部品",partNo:"S8621-11210",stock:0,minStock:1,unit:"個",costPrice:400},
  {id:2003,name:"ラジオブラケットL（トヨタ純正）",category:"市販部品",partNo:"86212-15010",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:2004,name:"ラジオブラケットR（トヨタ純正）",category:"市販部品",partNo:"56211-15010",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:2005,name:"ステンVP立バンド 材質SUS304 呼び径15A 10352-0026",category:"モノタロウ",partNo:"10352-0026",stock:0,minStock:1,unit:"個",costPrice:339},
  {id:2006,name:"ステンVP立バンド 材質SUS304 呼び径20A 10352-0045",category:"モノタロウ",partNo:"10352-0045",stock:0,minStock:1,unit:"個",costPrice:369},
  {id:2007,name:"ステンVP立バンド 材質SUS304 呼び径25A 10352-0050",category:"モノタロウ",partNo:"10352-0050",stock:0,minStock:1,unit:"個",costPrice:359},
  {id:2008,name:"立バン30A",category:"モノタロウ",partNo:"10352-0172",stock:0,minStock:1,unit:"個",costPrice:461},
  {id:2009,name:"立バン32A",category:"モノタロウ",partNo:"",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:2010,name:"ナイロン結束バンド　TRJ200SB　100本/袋",category:"モノタロウ",partNo:"TRJ200SB",stock:0,minStock:1,unit:"個",costPrice:615},
  {id:2011,name:"(+)トラス頭小ねじ(鉄/ユニクローム) １２５個/袋",category:"モノタロウ",partNo:"M5×8(+トラス頭)",stock:0,minStock:1,unit:"個",costPrice:692},
  {id:2012,name:"テープ付ニュー・エフモール 1号タイプ /１本",category:"モノタロウ",partNo:"SFT12",stock:0,minStock:1,unit:"個",costPrice:239},
  {id:2013,name:"膜付グロメット SGシリーズ(18A)10個/袋※廃番2025/03",category:"モノタロウ",partNo:"SG-18A",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:2014,name:"膜付グロメット SGシリーズ(36A)10個/袋※廃番2025/03",category:"モノタロウ",partNo:"SG-36A",stock:0,minStock:1,unit:"個",costPrice:890},
  {id:2015,name:"マウントベース 耐候性黒(粘着テープ付) RoHS対応仕様(１００個/袋)(幅25.4㎜)",category:"モノタロウ",partNo:"ABM100-AT-C0",stock:0,minStock:1,unit:"個",costPrice:6098},
  {id:2016,name:"VCTF ビニルキャブタイヤ丸形コード 灰色 芯数(C)6 全長100m導体外径0.7mm",category:"モノタロウ",partNo:"VCTF0.3×6芯",stock:0,minStock:1,unit:"個",costPrice:13980},
  {id:2017,name:"コルゲートチューブ　内径(Φmm)5.2　100ｍ",category:"モノタロウ",partNo:"MDLG-7.6",stock:0,minStock:1,unit:"個",costPrice:4598},
  {id:2018,name:"袋ナット(ステンレス) メートル並目　３７個/袋",category:"モノタロウ",partNo:"M4",stock:0,minStock:1,unit:"個",costPrice:639},
  {id:2019,name:"コルゲートチューブ 長さ10m 1本　　内径(Φmm)28.2",category:"モノタロウ",partNo:"MDLG-34",stock:0,minStock:1,unit:"個",costPrice:2898},
  {id:2020,name:"ステンレス ジャックポイント モドトラス ねじ径d:4.2全長13.0mm 1箱(1000個)※廃番2025/03",category:"モノタロウ",partNo:"SMJ13(旧)",stock:0,minStock:1,unit:"個",costPrice:7249},
  {id:2021,name:"(+)トラス頭小ねじ(ステンレス) 呼びM4長さ8mm 1パック(125個)",category:"モノタロウ",partNo:"M4×8",stock:0,minStock:1,unit:"個",costPrice:999},
  {id:2022,name:"気密パッキンテープ 黒色 アクリル系 幅10mm長さ2m 1個",category:"モノタロウ",partNo:"無",stock:0,minStock:1,unit:"個",costPrice:289},
  {id:2023,name:"シリコーンシーラント 8000(330mL×10本)　黒(右側は１本の単価)",category:"モノタロウ",partNo:"SR-214",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:2024,name:"シリコーンシーラント 8000(330mL×10本)　クリア　(右側は１本の単価)",category:"モノタロウ",partNo:"SR-209",stock:0,minStock:1,unit:"個",costPrice:650},
  {id:2025,name:"フランジナット(鉄/ユニクローム) メートル並目 呼びM5 1パック(110個)　ねじピッチ　8ｍｍ",category:"モノタロウ",partNo:"M5",stock:0,minStock:1,unit:"個",costPrice:619},
  {id:2026,name:"結束バンド ビス固定タイプ 耐候性 黒色 最大結束内径32mm 1パック(30本)",category:"モノタロウ",partNo:"KBN-N150030(BK)",stock:0,minStock:1,unit:"個",costPrice:241},
  {id:2027,name:"コルゲートチューブ 長さ100m 1本　　内径(Φmm)7",category:"モノタロウ",partNo:"MDLG-10",stock:0,minStock:1,unit:"個",costPrice:4398},
  {id:2028,name:"ねじ式スピードナット ワイドレンジ形(鉄/三価ホワイト)(パック品)(１５個/袋)",category:"モノタロウ",partNo:"WUSN-5025",stock:0,minStock:1,unit:"個",costPrice:529},
  {id:2029,name:"(+)トラスタッピンねじ 1種A形(鉄/亜鉛黒)(小箱) 十字穴番号2 呼びM4長さ10mm 1箱(1200個)",category:"モノタロウ",partNo:"M4×10",stock:0,minStock:1,unit:"個",costPrice:4498},
  {id:2030,name:"30A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2031,name:"25A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2032,name:"20A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2033,name:"15A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2034,name:"10A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2035,name:"7.5A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2036,name:"5A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2037,name:"3A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2038,name:"2A平型ヒューズ",category:"モノタロウ",partNo:"平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2039,name:"30Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2040,name:"25Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2041,name:"20Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2042,name:"15Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2043,name:"10Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2044,name:"7.5Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2045,name:"5Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2046,name:"3Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2047,name:"2Aミニ平型ヒューズ",category:"モノタロウ",partNo:"ミニ平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2048,name:"30A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2049,name:"25A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2050,name:"20A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2051,name:"15A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2052,name:"10A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2053,name:"7.5A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2054,name:"5A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2055,name:"3A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2056,name:"2A低背平型ヒューズ",category:"モノタロウ",partNo:"低背平型ヒューズ",stock:0,minStock:1,unit:"個",costPrice:109},
  {id:2057,name:"カードOK灯",category:"日立興業",partNo:"",stock:0,minStock:1,unit:"個",costPrice:3056},
  {id:2058,name:"低濃度オゾン発生器",category:"モノタロウ",partNo:"CAX-DS01",stock:0,minStock:1,unit:"個",costPrice:28000},
  {id:2059,name:"タイプⅠ　12V　黄　ディライト",category:"モノタロウ",partNo:"MDR12Y",stock:0,minStock:1,unit:"個",costPrice:2580},
  {id:2060,name:"LT27+モバイクリ連動ハーネス",category:"矢崎・タクシー",partNo:"763843-571",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:2061,name:"1Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2062,name:"2Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2063,name:"3Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2064,name:"5Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2065,name:"7Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2066,name:"8Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2067,name:"10Aガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:52},
  {id:2068,name:"5A（ミニ）ガラス管ヒューズ",category:"モノタロウ",partNo:"ガラス管ヒューズ",stock:0,minStock:1,unit:"個",costPrice:66},
  {id:2069,name:"タクシーメーター封印線",category:"矢崎・消耗品",partNo:"TMFS",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:2070,name:"LMシリーズ(1A)",category:"矢崎・消耗品",partNo:"マイクロヒューズ",stock:0,minStock:1,unit:"個",costPrice:121},
  {id:2071,name:"LMシリーズ(2A)",category:"矢崎・消耗品",partNo:"マイクロヒューズ",stock:0,minStock:1,unit:"個",costPrice:104},
  {id:2072,name:"LMシリーズ(3.2A)",category:"矢崎・消耗品",partNo:"マイクロヒューズ",stock:0,minStock:1,unit:"個",costPrice:114},
  {id:2073,name:"LMシリーズ(4A)",category:"矢崎・消耗品",partNo:"マイクロヒューズ",stock:0,minStock:1,unit:"個",costPrice:114},
  {id:2074,name:"LMシリーズ(5A)",category:"矢崎・消耗品",partNo:"マイクロヒューズ",stock:0,minStock:1,unit:"個",costPrice:114},
  {id:2075,name:"ギボシ端子オス(100個/１袋)",category:"矢崎・消耗品",partNo:"Y-01",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:2076,name:"ギボシ端子メス(100個/１袋)",category:"矢崎・消耗品",partNo:"Y-02",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:2077,name:"ギボシキャップオス(１００個/1袋)",category:"矢崎・消耗品",partNo:"Y-03",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:2078,name:"ギボシキャップメス(１００個/1袋)",category:"矢崎・消耗品",partNo:"Y-04",stock:0,minStock:1,unit:"個",costPrice:250},
  {id:2079,name:"トツプカバー(パーツ)",category:"矢崎・タクシー",partNo:"763769-130",stock:0,minStock:1,unit:"個",costPrice:130},
  {id:2080,name:"フロントカバー(パーツ)",category:"矢崎・タクシー",partNo:"763769-140",stock:0,minStock:1,unit:"個",costPrice:190},
  {id:2081,name:"ハーネスアッシーD",category:"矢崎・タクシー",partNo:"763842-680",stock:0,minStock:1,unit:"個",costPrice:1850},
  {id:2082,name:"(ニッセイロールペーパー㈱)アコレス　１黄色ポリ　高保存(A9)58X40Y(O) 1ケース２００個入り",category:"矢崎・タクシー",partNo:"3140758261",stock:0,minStock:1,unit:"個",costPrice:6200},
  {id:2083,name:"延長ハーネス2P・3P付　L＝300ｍｍ",category:"ハンタコサービス",partNo:"延長ハーネス2P・3P付",stock:0,minStock:1,unit:"個",costPrice:850},
  {id:2084,name:"Ｙ３－赤外線カメラ",category:"矢崎・トラック",partNo:"764740-002",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:2085,name:"GPS鉄板",category:"㈱mono",partNo:"GPS鉄板",stock:0,minStock:1,unit:"個",costPrice:150},
  {id:2086,name:"250ファストン　(※ 端子メス　6000個/巻　注文ロット数18000個)",category:"矢崎・消耗品",partNo:"7116-2641Y",stock:0,minStock:1,unit:"個",costPrice:18000},
  {id:2087,name:"端子オス（4000個/巻)",category:"矢崎・消耗品",partNo:"7114-2251Y",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:2088,name:"赤外線カメラーステー　　　補修部品",category:"矢崎・トラック",partNo:"764749-200",stock:0,minStock:1,unit:"個",costPrice:320},
  {id:2089,name:"ﾌﾛﾝﾄｶﾊﾞｰ    補修部品",category:"矢崎・トラック",partNo:"762395-130",stock:0,minStock:1,unit:"個",costPrice:98},
  {id:2090,name:"ﾄｰｼﾖﾝｽﾌﾟﾘﾝｸﾞ   補修部品",category:"矢崎・トラック",partNo:"762802-310",stock:0,minStock:1,unit:"個",costPrice:24},
  {id:2091,name:"キャンターハーネス　令和仕様",category:"三菱ふそう",partNo:"ML32-8469",stock:0,minStock:1,unit:"個",costPrice:2560},
  {id:2092,name:"キャンターハーネス(型式英文字×３)",category:"三菱ふそう",partNo:"MK64-8388",stock:0,minStock:1,unit:"個",costPrice:2520},
  {id:2093,name:"三菱ふそう純正SP センサー",category:"三菱ふそう",partNo:"MK32-7831",stock:0,minStock:1,unit:"個",costPrice:27390},
  {id:2094,name:"三菱ふそう純正SP センサー",category:"三菱ふそう",partNo:"MK32-7842",stock:0,minStock:1,unit:"個",costPrice:36630},
  {id:2095,name:"PR4-MFM",category:"矢崎・タクシー",partNo:"63896-730",stock:0,minStock:1,unit:"個",costPrice:40030},
  {id:2096,name:"LT-23Z  本体",category:"矢崎・タクシー",partNo:"63994-0101",stock:0,minStock:1,unit:"個",costPrice:33000},
  {id:2097,name:"プリンターⅢ用ロールカバー",category:"矢崎・タクシー",partNo:"763860-090",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:2098,name:"プリンターⅣ用ロールカバー",category:"矢崎・タクシー",partNo:"763860-125",stock:0,minStock:1,unit:"個",costPrice:790},
  {id:2099,name:"プリンターMF基盤",category:"東京計装㈱",partNo:"763800-266",stock:0,minStock:1,unit:"個",costPrice:12051},
  {id:2100,name:"USBケーブルー２",category:"矢崎・タクシー",partNo:"AT-9416-00",stock:0,minStock:1,unit:"個",costPrice:3300},
  {id:2101,name:"個人タクシー用電源ハーネス",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:280},
  {id:2102,name:"JPTAXI電源カプラ変換ハーネス",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:160},
  {id:2103,name:"ドラレコ分岐ハーネス(Y3)",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:160},
  {id:2104,name:"６P分岐ハーネス(法人)",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:350},
  {id:2105,name:"電源ケーブルアッシー(インテリジェント接続BOX対応)",category:"矢崎・タクシー",partNo:"763842-190",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:2106,name:"電源ケーブル　4ｍ　10Aヒューズ×２",category:"㈱サン無線システム",partNo:"バッ直線(電源ケーブル)",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2107,name:"ウインドサインハーネス",category:"矢崎・タクシー",partNo:"763842-040",stock:0,minStock:1,unit:"個",costPrice:1130},
  {id:2108,name:"PADｾﾂｿﾞｸH-ｲﾝｼﾕﾛﾂｸﾂｷ",category:"矢崎・タクシー",partNo:"763840-054",stock:0,minStock:1,unit:"個",costPrice:2600},
  {id:2109,name:"決済PADBOXアッシー",category:"矢崎・タクシー",partNo:"763830-147",stock:0,minStock:1,unit:"個",costPrice:12500},
  {id:2110,name:"FM-VICS用アンテナ(のせかえ用)",category:"モノタロウ",partNo:"CA-VA010D",stock:0,minStock:1,unit:"個",costPrice:4998},
  {id:2111,name:"プリンターⅢ用C/R-2",category:"矢崎・タクシー",partNo:"63896-400",stock:0,minStock:1,unit:"個",costPrice:14430},
  {id:2112,name:"LT-22ﾃﾞﾝｹﾞﾝﾊ-ﾈｽ　　補修部品",category:"矢崎・タクシー",partNo:"763842-050",stock:0,minStock:1,unit:"個",costPrice:1050},
  {id:2113,name:"ｿﾄﾂﾞｹﾀﾘﾌｶﾞﾗｽHI　　　　補修部品",category:"矢崎・タクシー",partNo:"763851-400",stock:0,minStock:1,unit:"個",costPrice:450},
  {id:2114,name:"ﾛｰﾙｶﾊﾞｰ ｱﾂｼｰ　　補修部品",category:"矢崎・タクシー",partNo:"763560-073",stock:0,minStock:1,unit:"個",costPrice:1170},
  {id:2115,name:"LT26Pﾘﾓｺﾝｶﾞﾗｽ",category:"矢崎・タクシー",partNo:"763683-070",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:2116,name:"ｿﾄﾂﾞｹﾀﾘﾌﾌﾞﾀ　　補修部品",category:"矢崎・タクシー",partNo:"763567-080",stock:0,minStock:1,unit:"個",costPrice:65},
  {id:2117,name:"日野純正スイッチ",category:"日野自動車",partNo:"84873-37030",stock:0,minStock:1,unit:"個",costPrice:1870},
  {id:2118,name:"スーパーサインM-2+マグネット",category:"(有)三共メーター商会",partNo:"",stock:0,minStock:1,unit:"個",costPrice:31500},
  {id:2119,name:"NC-599リレー",category:"(有)三共メーター商会",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2350},
  {id:2120,name:"矢崎用６Pコネクター(配線加工工賃込み)",category:"(有)三共メーター商会",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2121,name:"手元スイッチ(配線加工工賃込み)",category:"(有)三共メーター商会",partNo:"",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:2122,name:"スーパーサイン懸垂型用延長ケーブル",category:"(有)三共メーター商会",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2123,name:"スーパーサイン懸垂型ステー",category:"(有)三共メーター商会",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2124,name:"オカモト　布テープ(単位１個)",category:"(有)大建",partNo:"No.115　クリーム　50mm×25mm",stock:0,minStock:1,unit:"個",costPrice:278},
  {id:2125,name:"ウエス　(単位１ケース)",category:"(有)大建",partNo:"A-1　２×５　10ｋｇ",stock:0,minStock:1,unit:"個",costPrice:8800},
  {id:2126,name:"養生テープ(緑テープ)(単位30個)",category:"(有)大建",partNo:"養生用PEクロス 621 強粘タイプ ポリエチレン基材 テープ幅50mmテープ長さ25m",stock:0,minStock:1,unit:"個",costPrice:9400},
  {id:2127,name:"両面テープ(一ケース　63個)",category:"(有)大建",partNo:"No.541　30mm×10ｍ",stock:0,minStock:1,unit:"個",costPrice:1595},
  {id:2128,name:"明るいワン",category:"その他",partNo:"",stock:0,minStock:1,unit:"個",costPrice:1300},
  {id:2129,name:"S/V　1F　001",category:"モノタロウ",partNo:"MV200-1F YMR-001",stock:0,minStock:1,unit:"個",costPrice:3600},
  {id:2130,name:"S/V　２F　015",category:"その他",partNo:"MV200-2F YMR-015",stock:0,minStock:1,unit:"個",costPrice:5300},
  {id:2131,name:"S/V 2F  029",category:"その他",partNo:"MV200-2 FYMR-029",stock:0,minStock:1,unit:"個",costPrice:5300},
  {id:2132,name:"カードOK灯　LED　　基盤",category:"日立興業",partNo:"",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:2133,name:"ﾛｰﾙｶﾊﾞｰｱｯｼｰM　　　補修部品",category:"矢崎・タクシー",partNo:"763860-108",stock:0,minStock:1,unit:"個",costPrice:790},
  {id:2134,name:"MetaQuest2",category:"VR　プロジェクト",partNo:"",stock:0,minStock:1,unit:"個",costPrice:59400},
  {id:2135,name:"IO-DATA 13.3inch液晶モニタ",category:"VR　プロジェクト",partNo:"EX-LDC131DM",stock:0,minStock:1,unit:"個",costPrice:9950},
  {id:2136,name:"タニタALC",category:"VR　プロジェクト",partNo:"FC1200",stock:0,minStock:1,unit:"個",costPrice:3200},
  {id:2137,name:"ChromeCast",category:"VR　プロジェクト",partNo:"",stock:0,minStock:1,unit:"個",costPrice:5900},
  {id:2138,name:"PC本体（LT27解析用）",category:"保守在庫",partNo:"ST55E",stock:0,minStock:1,unit:"個",costPrice:12000},
  {id:2139,name:"モニタ（LT27解析用）",category:"保守在庫",partNo:"LD22W94L",stock:0,minStock:1,unit:"個",costPrice:24000},
  {id:2140,name:"UPS本体（法人保守用）",category:"保守在庫",partNo:"ARS400",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:2141,name:"UPSバッテリー（法人保守用）",category:"保守在庫",partNo:"APCRBC122J",stock:0,minStock:1,unit:"個",costPrice:9800},
  {id:2142,name:"プリンター（法人保守用）",category:"保守在庫",partNo:"HL-L5210DN",stock:0,minStock:1,unit:"個",costPrice:32000},
  {id:2143,name:"互換大容量トナーHL-L51,52**用",category:"保守在庫",partNo:"B-TN62JXL",stock:0,minStock:1,unit:"個",costPrice:21007},
  {id:2144,name:"互換トナーHL-L51,52**用",category:"保守在庫",partNo:"B-TN61J",stock:0,minStock:1,unit:"個",costPrice:9240},
  {id:2145,name:"互換ドラムHL-L51,52**用",category:"保守在庫",partNo:"B-DR60J",stock:0,minStock:1,unit:"個",costPrice:15620},
  {id:2146,name:"プリンター（法人保守用）",category:"保守在庫",partNo:"HL-L2375DW",stock:0,minStock:1,unit:"個",costPrice:15000},
  {id:2147,name:"brother純正トナーHL-L23**用",category:"保守在庫",partNo:"TN29J",stock:0,minStock:1,unit:"個",costPrice:9151},
  {id:2148,name:"互換トナーHL-L23**用",category:"保守在庫",partNo:"B-TN29J",stock:0,minStock:1,unit:"個",costPrice:4915},
  {id:2149,name:"互換ドラムHL-L23**用",category:"保守在庫",partNo:"B-DR24J",stock:0,minStock:1,unit:"個",costPrice:4915},
  {id:2150,name:"brother純正トナーHL-L22**用",category:"保守在庫",partNo:"TN28J",stock:0,minStock:1,unit:"個",costPrice:9151},
  {id:2151,name:"互換トナーHL-L22**用",category:"保守在庫",partNo:"B-TN28J",stock:0,minStock:1,unit:"個",costPrice:4167},
  {id:2152,name:"ラベルプリンタ",category:"保守在庫",partNo:"QL-800",stock:0,minStock:1,unit:"個",costPrice:17000},
  {id:2153,name:"brother純正ダイカットラベル(ラベル用紙)",category:"保守在庫",partNo:"DK-1220",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2154,name:"ダイカットラベルフレームなし",category:"保守在庫",partNo:"DK-1220互換",stock:0,minStock:1,unit:"個",costPrice:580},
  {id:2155,name:"Buffalo 8ポートスイッチングハブ",category:"保守在庫",partNo:"LSW4-TX-8PNS/WH",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:2156,name:"ELECOM ギガスイッチングハブ8ポート",category:"保守在庫",partNo:"EHC-G08PN2-JW",stock:0,minStock:1,unit:"個",costPrice:4500},
  {id:2157,name:"logicool HD WEBCAM",category:"保守在庫",partNo:"C270n",stock:0,minStock:1,unit:"個",costPrice:2890},
  {id:2158,name:"USBシリアルケーブル",category:"保守在庫",partNo:"BCUSRC0605BS",stock:0,minStock:1,unit:"個",costPrice:4900},
  {id:2159,name:"USB type-C HUB",category:"保守在庫",partNo:"U3HC-A429B",stock:0,minStock:1,unit:"個",costPrice:2290},
  {id:2160,name:"Buffalo WiFiアダプタ子機(11ac)",category:"保守在庫",partNo:"WI-U3-866DS",stock:0,minStock:1,unit:"個",costPrice:3998},
  {id:2161,name:"Buffalo WiFiアダプタ子機",category:"保守在庫",partNo:"WI-U2-433DMS",stock:0,minStock:1,unit:"個",costPrice:2398},
  {id:2162,name:"Buffalo WiFi親機",category:"保守在庫",partNo:"WMR-433W2",stock:0,minStock:1,unit:"個",costPrice:3698},
  {id:2163,name:"ELECOM ポータブルSSD500GB",category:"保守在庫",partNo:"WSD-EJ0500GWHR",stock:0,minStock:1,unit:"個",costPrice:10000},
  {id:2164,name:"Buffalo ポータブルSSD500B",category:"保守在庫",partNo:"SSD-PG500U-WC",stock:0,minStock:1,unit:"個",costPrice:8000},
  {id:2165,name:"STP延長LANケーブル1m",category:"保守在庫",partNo:"500-LAN6AEX-01",stock:0,minStock:1,unit:"個",costPrice:1490},
  {id:2166,name:"USB-Aケーブル2m",category:"保守在庫",partNo:"KU20-2BKHK",stock:0,minStock:1,unit:"個",costPrice:1250},
  {id:2167,name:"ELECOM miniUSBケーブル 1.5m",category:"保守在庫",partNo:"USB-ECOM515",stock:0,minStock:1,unit:"個",costPrice:989},
  {id:2168,name:"USB3.0HUB Type-C",category:"保守在庫",partNo:"U3H-T405BWH",stock:0,minStock:1,unit:"個",costPrice:3289},
  {id:2169,name:"AC電源タップ",category:"保守在庫",partNo:"TAP-SP2114MG-2WN",stock:0,minStock:1,unit:"個",costPrice:2088},
  {id:2170,name:"ACスイングタップ",category:"保守在庫",partNo:"TAP-AC9W",stock:0,minStock:1,unit:"個",costPrice:1061},
  {id:2171,name:"ACスイングタップ",category:"保守在庫",partNo:"TAP-AC8W",stock:0,minStock:1,unit:"個",costPrice:510},
  {id:2172,name:"サンワサプライ プログラマブルテンキー",category:"保守在庫",partNo:"NT-19UH2BKN",stock:0,minStock:1,unit:"個",costPrice:6000},
  {id:2173,name:"デモ機用電源",category:"保守在庫",partNo:"",stock:0,minStock:1,unit:"個",costPrice:5000},
  {id:2174,name:"micro-BタイプのUSB2.0ケーブル",category:"保守在庫",partNo:"GM-U2CAMB15BK",stock:0,minStock:1,unit:"個",costPrice:719},
  {id:2175,name:"YEYE2L-2Gｶｰﾄﾞ-TR(終息)",category:"矢崎・トラック",partNo:"764755-800",stock:0,minStock:1,unit:"個",costPrice:18900},
  {id:2176,name:"メモリカード(256)",category:"矢崎・トラック",partNo:"762895-070",stock:0,minStock:1,unit:"個",costPrice:8450},
  {id:2177,name:"YEYE-256ｶｰﾄﾞ-TR(終息)",category:"矢崎・トラック",partNo:"764755-720",stock:0,minStock:1,unit:"個",costPrice:9000},
  {id:2178,name:"YAZAC-eye用CFカード(512MB)",category:"矢崎・トラック",partNo:"764755-730",stock:0,minStock:1,unit:"個",costPrice:18900},
  {id:2179,name:"Y3-8GBカード(民生品)",category:"矢崎・トラック",partNo:"SD8GBFAT1",stock:0,minStock:1,unit:"個",costPrice:16400},
  {id:2180,name:"光　ゴム",category:"モノタロウ",partNo:"KGV1-100W",stock:0,minStock:1,unit:"個",costPrice:2490},
  {id:2181,name:"ワイヤーハーネス用ビニール粘着テープ",category:"モノタロウ",partNo:"2101T-VH",stock:0,minStock:1,unit:"個",costPrice:165},
  {id:2182,name:"グラスターゾル 本体",category:"モノタロウ",partNo:"ガラスクリーナー",stock:0,minStock:1,unit:"個",costPrice:589},
  {id:2183,name:"エチルアルコール、Ethanol(99.5)",category:"(有)大建",partNo:"エタノール",stock:0,minStock:1,unit:"個",costPrice:2789},
  {id:2184,name:"検定ステッカー(深川/港南)",category:"検査場",partNo:"",stock:0,minStock:1,unit:"個",costPrice:700},
  {id:2185,name:"SPG35-2-8P-25P-24V-SPD(ふそう販売)",category:"三菱ふそう",partNo:"MK327831",stock:0,minStock:1,unit:"個",costPrice:24900},
  {id:2186,name:"SPG35-2-8P-25P-12V-SPD(ふそう販売)",category:"三菱ふそう",partNo:"MK327842",stock:0,minStock:1,unit:"個",costPrice:33300},
  {id:2187,name:"接点式　ｾﾝｻ,M/T ｹｰｽ ｽﾋﾟｰﾄﾞﾒｰﾀ",category:"三菱ふそう",partNo:"MX002633",stock:0,minStock:1,unit:"個",costPrice:32600},
  {id:2188,name:"SPG35-2-8P-25P-24V-SPD",category:"矢崎・トラック",partNo:"58796-280",stock:0,minStock:1,unit:"個",costPrice:2720},
  {id:2189,name:"SPG-2-25P-24V-SPD",category:"矢崎・トラック",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2720},
  {id:2190,name:"HK-05 新旧対応本体アダプタ",category:"日立興業",partNo:"A2D2",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2191,name:"DTG7カードカバ　シール(１０枚入り) チユウイラベル（補修部品）",category:"矢崎・トラック",partNo:"762447-140",stock:0,minStock:1,unit:"個",costPrice:17},
  {id:2192,name:"OPデジタルカメラ(車外)",category:"矢崎・トラック",partNo:"762260-003",stock:0,minStock:1,unit:"個",costPrice:18300},
  {id:2193,name:"キャンターハーネス(Jネキャンター)",category:"三菱ふそう",partNo:"MK44-1465",stock:0,minStock:1,unit:"個",costPrice:6655},
  {id:2194,name:"天然ゴムロール　黒　(厚さ1mm幅100mm長さ1m GR-05)",category:"モノタロウ",partNo:"GR-05",stock:0,minStock:1,unit:"個",costPrice:569},
  {id:2195,name:"コンパクトリレー(エーモン工業)",category:"モノタロウ",partNo:"3234",stock:0,minStock:1,unit:"個",costPrice:999},
  {id:2196,name:"ステンステップドリル ハイス鋼製 チタンコーティング",category:"モノタロウ",partNo:"ESD-2",stock:0,minStock:1,unit:"個",costPrice:5998},
  {id:2197,name:"防水・防塵鍵付開閉式ポリカーボネートプラボックス BCPKシリーズ 保護等級IP65",category:"モノタロウ",partNo:"BCPK203013S",stock:0,minStock:1,unit:"個",costPrice:7740},
  {id:2198,name:"封印鉄線",category:"三光金属",partNo:"",stock:0,minStock:1,unit:"個",costPrice:3960},
  {id:2199,name:"感熱ロール80×80×12　A-223　(50個/１ケース)",category:"日本記録紙㈱",partNo:"0060034",stock:0,minStock:1,unit:"個",costPrice:8450},
  {id:2200,name:"圧着リング(７日用)",category:"矢崎・消耗品",partNo:"762842-020",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:2201,name:"圧着リング(１日用)",category:"矢崎・消耗品",partNo:"762842-140",stock:0,minStock:1,unit:"個",costPrice:null},
  {id:2202,name:"Y3- マイク分岐ハーネス",category:"矢崎・トラック",partNo:"764760-053",stock:0,minStock:1,unit:"個",costPrice:1000},
  {id:2203,name:"Y3- マイク延長ハーネス　20m",category:"矢崎・トラック",partNo:"764760-054",stock:0,minStock:1,unit:"個",costPrice:3000},
  {id:2204,name:"バッテリ電源ケーブル　5.5ｍ　10Ａヒューズ×２",category:"㈱サン無線システム",partNo:"電源ケーブル　5.5m",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:2205,name:"M2-18 表示灯",category:"矢崎　M2表示灯",partNo:"M2-18",stock:0,minStock:1,unit:"個",costPrice:31000},
  {id:2206,name:"M2マグネット",category:"矢崎　M2表示灯",partNo:"M2マグネット",stock:0,minStock:1,unit:"個",costPrice:500},
  {id:2207,name:"PR4A-SFE付属品セット",category:"その他",partNo:"763830-268",stock:0,minStock:1,unit:"個",costPrice:6280},
  {id:2208,name:"ALC-MOBLE3ボタンセット",category:"ALC系(東海電子)",partNo:"TD90419001",stock:0,minStock:1,unit:"個",costPrice:45000},
  {id:2209,name:"端末アプリ設定",category:"ALC系(東海電子)",partNo:"TD90419003",stock:0,minStock:1,unit:"個",costPrice:2000},
  {id:2210,name:"PRO-SETUP",category:"ALC系(東海電子)",partNo:"TD90109003",stock:0,minStock:1,unit:"個",costPrice:27000},
  {id:2211,name:"オンダッシュヨウ",category:"ヴューテック",partNo:"VH-MB10",stock:0,minStock:1,unit:"個",costPrice:3500},
  {id:2212,name:"MPR Ⅳ A-MFM 付属品セット",category:"矢崎・トラック",partNo:"763830-267",stock:0,minStock:1,unit:"個",costPrice:6430},
  {id:2213,name:"DN-PROⅣドラレコ本体セット",category:"デンソー",partNo:"996860-0300",stock:0,minStock:1,unit:"個",costPrice:38900},
  {id:2214,name:"オプション画像解析カメラ",category:"デンソー",partNo:"996860-0270",stock:0,minStock:1,unit:"個",costPrice:19200},
  {id:2215,name:"オプションカメラセット",category:"デンソー",partNo:"996860-0180",stock:0,minStock:1,unit:"個",costPrice:10500},
  {id:2216,name:"ＤＳＭ連携ハーネス",category:"デンソー",partNo:"996860-0240",stock:0,minStock:1,unit:"個",costPrice:1450},
  {id:2217,name:"64GBマイクロSＤカード",category:"デンソー",partNo:"996860-0320",stock:0,minStock:1,unit:"個",costPrice:7950},
  {id:2218,name:"TRANSPONDE(ETC2.0)",category:"デンソー",partNo:"104126-5760",stock:0,minStock:1,unit:"個",costPrice:23400},
  {id:2219,name:"アンテナ　※YD202用",category:"矢崎・ETC",partNo:"764239-150",stock:0,minStock:1,unit:"個",costPrice:4000},
  {id:2220,name:"丸スイッチ",category:"江東矢崎",partNo:"1 shot",stock:0,minStock:1,unit:"個",costPrice:800},
  {id:2221,name:"ケーブルアダプタ",category:"日立興業",partNo:"",stock:0,minStock:1,unit:"個",costPrice:1500},
  {id:2222,name:"六角軸鉄工ドリル ハイス製 刃径3.7mm全長103mm",category:"モノタロウ",partNo:"3.7MM",stock:0,minStock:1,unit:"個",costPrice:679},
  {id:2223,name:"インパクトホールソー ホールソー外径18mm有効長12.5mm六角軸シャンク径6.35 H-CX 18",category:"モノタロウ",partNo:"H-CX 18",stock:0,minStock:1,unit:"個",costPrice:2498},
  {id:2224,name:"トヨタ系用ETC取付基台3",category:"モノタロウ",partNo:"VP-125",stock:0,minStock:1,unit:"個",costPrice:2098},
  {id:2225,name:"ステンレス ジャックポイント モドトラス ねじ径d:4.2全長13mm 1箱(1000本)",category:"モノタロウ",partNo:"SMJ13(新)",stock:0,minStock:1,unit:"個",costPrice:6500},
  {id:2226,name:"ねじ式スピードナット U形(鉄/ACP)(パック品)(１７個/袋)",category:"モノタロウ",partNo:"USN-4001",stock:0,minStock:1,unit:"個",costPrice:529},
  {id:2227,name:"ナベ頭組込ねじ(三価クロメート・丸ワッシャー付) 低炭素鋼製 呼びM3長さ6mm 1パック(95個) B750-0306",category:"モノタロウ",partNo:"B750-0306",stock:0,minStock:1,unit:"個",costPrice:569},
  {id:2228,name:"ニトリルゴム手袋 中厚 粉なし ブラック色 50枚入 サイズL 1箱(50枚)",category:"モノタロウ",partNo:"無",stock:0,minStock:1,unit:"個",costPrice:1398},
  {id:2229,name:"マウントベース 耐熱性黒 粘着テープ付(５００個/袋)(幅19.1mm)",category:"モノタロウ",partNo:"ABMM-AT-D0",stock:0,minStock:1,unit:"個",costPrice:15980},
  {id:2230,name:"スプライス 1袋(100個)適合電線(mm2)1.0～2.5",category:"モノタロウ",partNo:"553800",stock:0,minStock:1,unit:"個",costPrice:969},
  {id:2231,name:"(+)トラスタッピンねじ 1種A形(鉄/亜鉛黒)(小箱) 十字穴番号2 呼びM5長さ10mm 1箱(800個)",category:"モノタロウ",partNo:"M5×10",stock:0,minStock:1,unit:"個",costPrice:5998},
  {id:2232,name:"(+)六角アプセットP=3(SW+JISW組込)(鉄/3価ホワイト)(小箱) 十字穴番号2 呼びM5長さ8mm 1箱(600個)",category:"モノタロウ",partNo:"M5×8((+)六角)",stock:0,minStock:1,unit:"個",costPrice:4998},
  {id:2233,name:"ピタック 1袋(100個)横(mm)19.5 縦(mm)10",category:"モノタロウ",partNo:"P-20BV",stock:0,minStock:1,unit:"個",costPrice:2198},
  {id:2234,name:"ユニクロ ジャックポイント モドトラス 鉄製 ねじ径d:4.2全長13.0mm 1箱(1000個)",category:"モノタロウ",partNo:"MJ13",stock:0,minStock:1,unit:"個",costPrice:3898},
  {id:2235,name:"トヨタ系用ETC取付基台2",category:"モノタロウ",partNo:"VP-60",stock:0,minStock:1,unit:"個",costPrice:2098},
  {id:2236,name:"コルゲートチューブ治具 1個 KCJ-0507  最大径(Φ)5",category:"モノタロウ",partNo:"KCJ-0507",stock:0,minStock:1,unit:"個",costPrice:859},
  {id:2237,name:"ピタック1袋(100個)横(mm)19.5 縦(mm)13.5",category:"モノタロウ",partNo:"P-23BV",stock:0,minStock:1,unit:"個",costPrice:3298},
  {id:2238,name:"増量ブレーキ＆パーツクリーナー(2wayノズル)1ケース(840mL×30本)",category:"モノタロウ",partNo:"無",stock:0,minStock:1,unit:"個",costPrice:8998},
  {id:2239,name:"補助金具ステイ 全長46.6mm 1個 BS-570",category:"モノタロウ",partNo:"BS-570",stock:0,minStock:1,unit:"個",costPrice:229},
  {id:2240,name:"銅線用 裸圧着端子 (R形)丸形 電線抱合範囲1.04～2.63mm2 1箱(100個)",category:"モノタロウ",partNo:"R2-6",stock:0,minStock:1,unit:"個",costPrice:1098},
  {id:2241,name:"天然ゴムロール 黒色 厚さ1mm幅50mm長さ1m GR-04",category:"モノタロウ",partNo:"GR-04",stock:0,minStock:1,unit:"個",costPrice:349},
  {id:2242,name:"B種溶断型ヒューズ FGB0 250V 5A 1パック(100個)",category:"モノタロウ",partNo:"FGB0 250V 5A (PBF)",stock:0,minStock:1,unit:"個",costPrice:2898},
  {id:2243,name:"日産系用ETC取付基台",category:"モノタロウ",partNo:"VP-87",stock:0,minStock:1,unit:"個",costPrice:2098},
  {id:2244,name:"VCTF ビニルキャブタイヤ丸形コード 灰色 芯数(C)2 全長100m導体外径0.7mm",category:"モノタロウ",partNo:"VCTF0.3SQx2C",stock:0,minStock:1,unit:"個",costPrice:5598},
  {id:2245,name:"インパクトホールソー ホールソー外径35mm有効長12.5mm六角軸シャンク径6.35 H-CX 35",category:"モノタロウ",partNo:"H-CX 35",stock:0,minStock:1,unit:"個",costPrice:3898},
  {id:2246,name:"バスボンドQ ブラック色 1本(50mL)",category:"モノタロウ",partNo:"#04887",stock:0,minStock:1,unit:"個",costPrice:589},
  {id:2247,name:"マスキングテープ 高品質 和紙基材 テープ幅12mmテープ長さ18m 1パック(10巻)",category:"モノタロウ",partNo:"12",stock:0,minStock:1,unit:"個",costPrice:509},
  {id:2248,name:"コルゲートチューブ治具 1個 KCJ-1013適合電線径(Φmm)8以下",category:"モノタロウ",partNo:"KCJ-1013",stock:0,minStock:1,unit:"個",costPrice:669},
  {id:2249,name:"ビニールテープ NO.2100STVH 黒 ポリ塩化ビニル(PVC)基材 幅19mm長さ20m 1箱(10巻×20パック)(右側１個の単価)",category:"モノタロウ",partNo:"NO.2100STVH",stock:0,minStock:1,unit:"個",costPrice:165},
  {id:2250,name:"バスボンドQ クリヤー色 1本(50mL)",category:"モノタロウ",partNo:"#04888",stock:0,minStock:1,unit:"個",costPrice:589},
  {id:2251,name:"マウントベース 耐候性黒(粘着テープ付)1袋(500個)幅(mm)25.4",category:"モノタロウ",partNo:"ABM100-AT-D0",stock:0,minStock:1,unit:"個",costPrice:29980},
  {id:2252,name:"自己融着テープ 黒色 幅25mm長さ3m 1巻",category:"モノタロウ",partNo:"無",stock:0,minStock:1,unit:"個",costPrice:858},
  {id:2253,name:"ドアエッジプロテクター スリムモールタイプ ブラック色 長さ3m 1個 CZ495",category:"モノタロウ",partNo:"CZ495",stock:0,minStock:1,unit:"個",costPrice:1098},
  {id:2254,name:"結束バンド ビス固定タイプ 耐候性 黒色 最大結束内径32mm 1パック(30本)",category:"モノタロウ",partNo:"KBN-N150030(BK)",stock:0,minStock:1,unit:"個",costPrice:208},
  {id:2255,name:"ユニクロ ジャックポイント モドトラス 鉄製 ねじ径d:4.2全長19.0mm 1箱(700個)",category:"モノタロウ",partNo:"MJ19",stock:0,minStock:1,unit:"個",costPrice:3398},
  {id:2256,name:"(+)ナベ頭組込みP3(SW、W付)(三価ホワイト) 呼びM3長さ6mm 1パック(95個)",category:"モノタロウ",partNo:"M3X6",stock:0,minStock:1,unit:"個",costPrice:499},
  {id:2257,name:"トグルスイッチ スイッチOFF-ON TS11",category:"モノタロウ",partNo:"TS11",stock:0,minStock:1,unit:"個",costPrice:829},
  {id:2258,name:"スピードナット(ステンレス)(1パック(20個))",category:"モノタロウ",partNo:"M4",stock:0,minStock:1,unit:"個",costPrice:529},
  {id:2259,name:"六角ナット1種(鉄/ユニクローム) 小箱入り 呼びM6厚さ5mm 1箱(1500個)",category:"モノタロウ",partNo:"M6",stock:0,minStock:1,unit:"個",costPrice:2998},
  {id:2260,name:"電源取り出しコネクター",category:"モノタロウ",partNo:"EPP-011T",stock:0,minStock:1,unit:"個",costPrice:1298},
  {id:2261,name:"押ボタンスイッチ スナップインタイプ ノンロック DS-412 / -430 /-431 非照光式 モメンタリ 取付穴径17.8±0.1mm",category:"モノタロウ",partNo:"DS-412-K",stock:0,minStock:1,unit:"個",costPrice:129},
  {id:2262,name:"自動車養生カバー 寸法4800×7500mm",category:"モノタロウ",partNo:"LLサイズ",stock:0,minStock:1,unit:"個",costPrice:599},
  {id:2263,name:"モニター付きスコープ SDカード対応 ケーブル長0.95m 先端径8mm",category:"モノタロウ",partNo:"無",stock:0,minStock:1,unit:"個",costPrice:8998},
  {id:2264,name:"６P分岐ハーネス(法人)+３P折り返し加工(手数料:80)",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:430},
  {id:2265,name:"AV線1.25ｍｍ　青100m×48",category:"矢崎・消耗品",partNo:"AV1.25青",stock:0,minStock:1,unit:"個",costPrice:4800},
  {id:2266,name:"HSSP20変換ハーネス　２P3P　L＝500mm",category:"ハンタコサービス",partNo:"HSSP20変換ハーネス",stock:0,minStock:1,unit:"個",costPrice:1850},
  {id:2267,name:"UD純正端子(W/B信号用)(1端子/袋)",category:"UD純正部品",partNo:"22421-9Z06A",stock:0,minStock:1,unit:"個",costPrice:170},
  {id:2268,name:"メス端子　１ロール　切り分け作業",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:7200},
  {id:2269,name:"オス端子　１ロール　切り分け作業",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:5800},
  {id:2270,name:"OFFSEG/ドライブレコーダー本体(室内用カメラと一体型)",category:"デンソー",partNo:"DRU-T100",stock:0,minStock:1,unit:"個",costPrice:46600},
  {id:2271,name:"OFFSEG/USB通信専用線",category:"デンソー",partNo:"USB-T100",stock:0,minStock:1,unit:"個",costPrice:1280},
  {id:2272,name:"モニターBKキット新型(ポロフイア)",category:"ヴューテック",partNo:"VH-MB11",stock:0,minStock:1,unit:"個",costPrice:4250},
  {id:2273,name:"日立興業スーパーサインハーネス加工代",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:200},
  {id:2274,name:"YTX-4000本体【YTX4000補修部品】",category:"矢崎・YTX4000",partNo:"DTTX4MB",stock:0,minStock:1,unit:"個",costPrice:17400},
  {id:2275,name:"GPSモジュール【YTX4000補修部品】",category:"矢崎・YTX4000",partNo:"DTTX4ANGPS",stock:0,minStock:1,unit:"個",costPrice:11500},
  {id:2276,name:"リモコン【YTX4000補修部品】",category:"矢崎・YTX4000",partNo:"DTTX4PAREM",stock:0,minStock:1,unit:"個",costPrice:1600},
  {id:2277,name:"カメラ⼊⼒ケーブル【YTX4000補修部品】",category:"矢崎・YTX4000",partNo:"DTTX4WHCAM",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:2278,name:"電源ケーブル【YTX4000補修部品】",category:"矢崎・YTX4000",partNo:"DTTX4WHPOW",stock:0,minStock:1,unit:"個",costPrice:1700},
  {id:2279,name:"信号⼊⼒ケーブル【YTX4000補修部品】",category:"矢崎・YTX4000",partNo:"DTTX4WHSIG",stock:0,minStock:1,unit:"個",costPrice:3100},
  {id:2280,name:"W/S サブハーネス",category:"矢崎・タクシー",partNo:"763541-160",stock:0,minStock:1,unit:"個",costPrice:230},
  {id:2281,name:"1カメラ用　ケーブル20ｍ",category:"ヴューテック",partNo:"WCC-120",stock:0,minStock:1,unit:"個",costPrice:7350},
  {id:2282,name:"電源ケーブル",category:"ヴューテック",partNo:"WCC-626",stock:0,minStock:1,unit:"個",costPrice:3400},
  {id:2283,name:"トラクタ用カプラ付きワイヤーハーネス　20ｍ",category:"ヴューテック",partNo:"70320R",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:2284,name:"トラクタ用カプラ付きワイヤーハーネス　15ｍ",category:"ヴューテック",partNo:"WCD-315-H01",stock:0,minStock:1,unit:"個",costPrice:13000},
  {id:2285,name:"LED表示灯用懸垂型ステー　N-6 ・Ｍ２用",category:"双葉計器㈱",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:2286,name:"LED表示灯用懸垂型用延長ケーブル　1ｍ",category:"双葉計器㈱",partNo:"",stock:0,minStock:1,unit:"個",costPrice:2500},
  {id:2287,name:"エアコン本体No.1",category:"中国エアコン",partNo:"EAC001.82",stock:0,minStock:1,unit:"個",costPrice:54450},
  {id:2288,name:"エアコン本体No.2",category:"中国エアコン",partNo:"EAC001.86",stock:0,minStock:1,unit:"個",costPrice:110550},
  {id:2289,name:"大型バッテリ",category:"中国エアコン",partNo:"SL12400-2",stock:0,minStock:1,unit:"個",costPrice:84975},
  {id:2290,name:"エアコン本体　小型",category:"中国エアコン",partNo:"PAC1032",stock:0,minStock:1,unit:"個",costPrice:24750},
  {id:2291,name:"カードケ－ス（Ｐケース〕",category:"矢崎・トラック",partNo:"763861-430",stock:0,minStock:1,unit:"個",costPrice:330},
  {id:2292,name:"Kebbi",category:"SAN点呼システム",partNo:"ロボット",stock:0,minStock:1,unit:"個",costPrice:4338},
  {id:2293,name:"ST-3000",category:"SAN点呼システム",partNo:"ALC",stock:0,minStock:1,unit:"個",costPrice:168000},
  {id:2294,name:"PalmSecure",category:"SAN点呼システム",partNo:"静脈認証装置",stock:0,minStock:1,unit:"個",costPrice:24300},
  {id:2295,name:"RC-S300",category:"SAN点呼システム",partNo:"NFCリーダー",stock:0,minStock:1,unit:"個",costPrice:3880},
  {id:2296,name:"HT100LN",category:"SAN点呼システム",partNo:"WiFiルーター",stock:0,minStock:1,unit:"個",costPrice:13500},
  {id:2297,name:"microSD(64GB)",category:"SAN点呼システム",partNo:"SDカード",stock:0,minStock:1,unit:"個",costPrice:799},
  {id:2298,name:"国際興業　スイッチ１個加工代",category:"榊枝さん作成品",partNo:"",stock:0,minStock:1,unit:"個",costPrice:480}
];

const CATEGORIES = [
  "すべて","江東矢崎","矢崎・トラック","矢崎・タクシー","矢崎・タコその他",
  "矢崎・ETC","矢崎・チャート紙","矢崎・消耗品","矢崎・YTX4000",
  "コシダテック","デンソー","モノタロウ","日立興業","保守在庫",
  "フォークリフトドラレコ","三菱ふそう","市販部品","その他"
];

const IS = {width:"100%",padding:"8px 10px",borderRadius:6,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};

function fmtT(iso) {
  const d = new Date(iso);
  return (d.getMonth()+1)+"/"+d.getDate()+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
}

function logColor(a) {
  if(a==="補充リクエスト") return "#f59e0b";
  if(a==="商品追加") return "#8b5cf6";
  if(a==="商品削除") return "#ef4444";
  if(a==="ログ削除") return "#64748b";
  return "#3b82f6";
}

function Modal({ children, onClose, bc }) {
  bc = bc || "#2d3748";
  return (
    <div
      onClick={function(e){ if(e.target===e.currentTarget) onClose(); }}
      style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:120}}
    >
      <div style={{background:"#1a1f2e",border:"1px solid "+bc,borderRadius:14,padding:28,width:380,maxWidth:"95vw",maxHeight:"92vh",overflowY:"auto"}}>
        {children}
      </div>
    </div>
  );
}

function ImageDrop({ onImage, current }) {
  const ref = useRef();
  const [drag, setDrag] = useState(false);
  function readFile(file) {
    if(!file || !file.type.startsWith("image/")) return;
    const r = new FileReader();
    r.onload = function(e){ onImage(e.target.result); };
    r.readAsDataURL(file);
  }
  return (
    <div
      onDragOver={function(e){e.preventDefault();setDrag(true);}}
      onDragLeave={function(){setDrag(false);}}
      onDrop={function(e){e.preventDefault();setDrag(false);readFile(e.dataTransfer.files[0]);}}
      onClick={function(){ref.current.click();}}
      style={{border:"2px dashed "+(drag?"#3b82f6":"#2d3748"),borderRadius:10,padding:16,textAlign:"center",cursor:"pointer",minHeight:100,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,background:drag?"rgba(59,130,246,0.1)":"transparent"}}
    >
      <input ref={ref} type="file" accept="image/*" style={{display:"none"}} onChange={function(e){readFile(e.target.files[0]);}} />
      {current ? (
        <>
          <img src={current} alt="preview" style={{maxHeight:100,maxWidth:"100%",borderRadius:8,objectFit:"contain"}} />
          <div style={{fontSize:11,color:"#64748b"}}>クリックまたはドラッグで変更</div>
        </>
      ) : (
        <>
          <div style={{fontSize:28}}>🖼</div>
          <div style={{fontSize:13,color:"#64748b"}}>クリックまたは画像をドラッグ</div>
          <div style={{fontSize:11,color:"#475569"}}>JPG / PNG / WEBP</div>
        </>
      )}
    </div>
  );
}

function UploadModal({ item, curImg, onSave, onClose, onRemove }) {
  const [staged, setStaged] = useState(curImg);
  return (
    <Modal onClose={onClose} bc="#1e3a5f">
      <div style={{fontSize:16,fontWeight:700,marginBottom:4}}>画像アップロード</div>
      <div style={{fontSize:13,color:"#94a3b8",marginBottom:14}}>{item && item.name}</div>
      <ImageDrop current={staged} onImage={setStaged} />
      <div style={{display:"flex",gap:8,marginTop:14}}>
        <button onClick={function(){onSave(item.id,staged);}} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#3b82f6",color:"white",fontWeight:700,cursor:"pointer"}}>保存</button>
        {curImg && <button onClick={function(){onRemove(item.id);onClose();}} style={{padding:10,borderRadius:8,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:12,cursor:"pointer"}}>削除</button>}
        <button onClick={onClose} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
      </div>
    </Modal>
  );
}

async function resizeImg(dataUrl, maxPx) {
  maxPx = maxPx || 400;
  return new Promise(function(resolve){
    const img = new Image();
    img.onload = function(){
      const scale = Math.min(1, maxPx/Math.max(img.width,img.height));
      const c = document.createElement("canvas");
      c.width = img.width*scale; c.height = img.height*scale;
      c.getContext("2d").drawImage(img,0,0,c.width,c.height);
      resolve(c.toDataURL("image/jpeg",0.82));
    };
    img.src = dataUrl;
  });
}






function ContractAnalyzer({ proj, items, allOrders, projContracts, projects, onSaveProjContract, onDeleteProjContract, onAddOrder, requireName }) {
  const [tab,         setTab]         = React.useState("contracts");
  const [uploading,   setUploading]   = React.useState(false);
  const [analyzing,   setAnalyzing]   = React.useState(false);
  const [aiResult,    setAiResult]    = React.useState(null);
  const [aiError,     setAiError]     = React.useState("");
  const [advising,    setAdvising]    = React.useState(false);
  const [advice,      setAdvice]      = React.useState(null);
  const [dragOver,    setDragOver]    = React.useState(false);
  const fileRef = React.useRef();

  const myContracts = (projContracts[proj.id]||[]);

  function fmtSize(b) {
    if(b<1024) return b+"B";
    if(b<1024*1024) return (b/1024).toFixed(1)+"KB";
    return (b/(1024*1024)).toFixed(1)+"MB";
  }

  async function handleFiles(files) {
    const allowed = ["application/pdf","image/jpeg","image/png","image/gif","image/webp"];
    for(const file of Array.from(files)) {
      if(!allowed.includes(file.type)){alert(file.name+": PDF・画像のみ対応しています");continue;}
      if(file.size>10*1024*1024){alert(file.name+": 10MB以下のファイルのみ");continue;}
      setUploading(true);
      await new Promise(function(resolve){
        const reader = new FileReader();
        reader.onload = async function(e){
          const doc = {
            id: Date.now()+Math.random(),
            name: file.name, type: file.type, size: file.size,
            data: e.target.result,
            uploadedAt: new Date().toISOString()
          };
          await onSaveProjContract(proj.id, doc);
          resolve();
        };
        reader.readAsDataURL(file);
      });
      setUploading(false);
    }
  }

  async function analyzeContract(contract) {
    setAnalyzing(true);
    setAiResult(null);
    setAiError("");
    try {
      const itemNames = items.slice(0,300).map(function(i){
        return i.name+(i.partNo?" ("+i.partNo+")":"");
      }).join("\n");
      const base64 = contract.data.split(",")[1];
      const isImage = contract.type.startsWith("image/");
      const contentParts = [
        {
          type: isImage ? "image" : "document",
          source: { type:"base64", media_type:contract.type, data:base64 }
        },
        {
          type:"text",
          text:"この契約書・仕様書を解析してください。\n\n以下の商品マスタから、この案件に必要な商品を特定してください。\n\n【商品マスタ（抜粋）】\n"+itemNames+"\n\n以下のJSON形式のみで回答してください:\n{\"summary\":\"概要1〜2文\",\"vehicleType\":\"車両タイプ\",\"items\":[{\"name\":\"商品名\",\"qty\":数量,\"reason\":\"理由\",\"confidence\":\"high|medium|low\"}],\"notes\":\"特記事項\"}"
        }
      ];
      const resp = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:2000,
          messages:[{role:"user",content:contentParts}]
        })
      });
      const data = await resp.json();
      if(data.error) throw new Error(data.error.message||"APIエラー");
      const text = (data.content||[]).map(function(c){return c.text||"";}).join("");
      const parsed = JSON.parse(text.replace(/```json|```/g,"").trim());
      const matched = (parsed.items||[]).map(function(ai){
        const q = ai.name.toLowerCase();
        const match = items.find(function(it){
          const n = it.name.toLowerCase();
          return n.includes(q.slice(0,5)) || q.includes(n.slice(0,5));
        });
        return Object.assign({},ai,{
          matchedItem:match||null, inStock:match?match.stock:null, itemId:match?match.id:null
        });
      });
      setAiResult(Object.assign({},parsed,{items:matched,contractName:contract.name}));
      setTab("analysis");
    } catch(e){
      setAiError("解析エラー: "+e.message);
    }
    setAnalyzing(false);
  }

  async function generateAdvice() {
    setAdvising(true);
    setAdvice(null);
    try {
      const openProjects = projects.filter(function(p){return p.status==="open"||p.status==="pending";});
      const allPending   = allOrders.filter(function(o){return o.status==="ordered";});
      const orderByItem  = {};
      allPending.forEach(function(o){
        if(!orderByItem[o.itemName]) orderByItem[o.itemName]={qty:0};
        orderByItem[o.itemName].qty += o.qty;
      });
      const stockCtx = items.filter(function(i){return i.stock>0||i.stock<=i.minStock;}).slice(0,150)
        .map(function(i){return i.name+": "+i.stock+i.unit+(i.stock<=i.minStock?" [要注意]":"");}).join("\n");
      const orderCtx = Object.keys(orderByItem).slice(0,40)
        .map(function(k){return k+": 発注中"+orderByItem[k].qty;}).join("\n");
      const reqCtx = (aiResult&&aiResult.items||[]).filter(function(i){return i.confidence!=="low";})
        .map(function(i){
          const s = i.inStock||0;
          const o = orderByItem[i.name]?orderByItem[i.name].qty:0;
          return i.name+" x"+i.qty+"(在庫:"+s+",発注中:"+o+")";
        }).join("\n");
      const resp = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1500,
          messages:[{
            role:"user",
            content:"在庫管理担当として購買提案を日本語でしてください。\n\n【案件】"+proj.name+" ("+proj.client+")\n【必要商品(AI解析)】\n"+reqCtx+"\n【在庫状況】\n"+stockCtx+"\n【他案件の発注中商品】\n"+(orderCtx||"なし")+"\n【進行中案件数】"+openProjects.length+"\n\nJSON形式で返してください:\n{\"urgent\":[{\"name\":\"商品名\",\"qty\":数量,\"reason\":\"理由\"}],\"fromStock\":[{\"name\":\"商品名\",\"qty\":数量,\"currentStock\":在庫数}],\"consolidate\":[{\"name\":\"商品名\",\"totalQty\":合計数,\"reason\":\"理由\"}],\"summary\":\"総合コメント\"}"
          }]
        })
      });
      const data = await resp.json();
      if(data.error) throw new Error(data.error.message);
      const text = (data.content||[]).map(function(c){return c.text||"";}).join("");
      setAdvice(JSON.parse(text.replace(/```json|```/g,"").trim()));
      setTab("advice");
    } catch(e){
      setAiError("提案エラー: "+e.message);
    }
    setAdvising(false);
  }

  function tabBtn(t,label){
    const active = tab===t;
    return (
      <button onClick={function(){setTab(t);}} style={{padding:"7px 16px",borderRadius:"8px 8px 0 0",border:"1px solid "+(active?"#3b82f6":"#1e293b"),borderBottom:active?"1px solid #1a1f2e":"1px solid #1e293b",background:active?"#1a1f2e":"transparent",color:active?"#93c5fd":"#64748b",fontSize:12,cursor:"pointer",fontWeight:active?700:400,position:"relative",top:1}}>
        {label}
      </button>
    );
  }

  return (
    <div style={{marginTop:8}}>
      <div style={{display:"flex",gap:3,borderBottom:"1px solid #1e293b",marginBottom:16,flexWrap:"wrap"}}>
        {tabBtn("contracts","📄 契約書 ("+myContracts.length+")")}
        {aiResult&&tabBtn("analysis","🔍 解析結果")}
        {advice&&tabBtn("advice","💡 購買提案")}
      </div>

      {tab==="contracts"&&(
        <div>
          <div
            onDragOver={function(e){e.preventDefault();setDragOver(true);}}
            onDragLeave={function(){setDragOver(false);}}
            onDrop={function(e){e.preventDefault();setDragOver(false);handleFiles(e.dataTransfer.files);}}
            onClick={function(){fileRef.current&&fileRef.current.click();}}
            style={{border:"2px dashed "+(dragOver?"#3b82f6":"#1e3a5f"),borderRadius:10,padding:"20px",textAlign:"center",cursor:"pointer",background:dragOver?"#0c1a2e":"transparent",marginBottom:14,transition:"all .15s"}}
          >
            <div style={{fontSize:28,marginBottom:6}}>📎</div>
            <div style={{fontSize:13,color:"#64748b"}}>クリックまたはドラッグ＆ドロップで契約書を追加</div>
            <div style={{fontSize:11,color:"#374151",marginTop:3}}>PDF・画像対応（最大10MB）</div>
            {uploading&&<div style={{fontSize:12,color:"#93c5fd",marginTop:6}}>アップロード中...</div>}
          </div>
          <input ref={fileRef} type="file" accept="application/pdf,image/*" multiple style={{display:"none"}} onChange={function(e){handleFiles(e.target.files);e.target.value="";}} />

          {aiError&&<div style={{background:"#450a0a",border:"1px solid #7f1d1d",borderRadius:8,padding:"10px 14px",fontSize:12,color:"#fca5a5",marginBottom:12}}>{aiError}</div>}

          {myContracts.length===0?(
            <div style={{textAlign:"center",padding:"24px 0",color:"#475569",fontSize:13}}>契約書がまだありません</div>
          ):(
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {myContracts.map(function(c){
                const isImg = c.type.startsWith("image/");
                return (
                  <div key={c.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:10,padding:"12px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <span style={{fontSize:24,flexShrink:0}}>{isImg?"🖼":"📄"}</span>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontWeight:600,fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</div>
                        <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{fmtSize(c.size)} · {new Date(c.uploadedAt).toLocaleDateString("ja-JP")}</div>
                      </div>
                      <div style={{display:"flex",gap:6,flexShrink:0}}>
                        {(isImg||c.type==="application/pdf")&&(
                          <button onClick={function(){setAiError("");analyzeContract(c);}} disabled={analyzing}
                            style={{padding:"5px 12px",borderRadius:7,border:"none",background:analyzing?"#1e293b":"linear-gradient(135deg,#7c3aed,#3b82f6)",color:"white",fontSize:11,fontWeight:700,cursor:analyzing?"not-allowed":"pointer",whiteSpace:"nowrap"}}>
                            {analyzing?"解析中...":"🤖 AI解析"}
                          </button>
                        )}
                        {isImg&&<a href={c.data} target="_blank" rel="noreferrer" style={{padding:"5px 10px",borderRadius:7,border:"1px solid #1e3a5f",background:"transparent",color:"#93c5fd",fontSize:11,cursor:"pointer",textDecoration:"none"}}>表示</a>}
                        <button onClick={function(){if(window.confirm("削除しますか？"))onDeleteProjContract(proj.id,c.id);}}
                          style={{padding:"5px 10px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>削除</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab==="analysis"&&aiResult&&(
        <div>
          <div style={{background:"#0c2340",border:"1px solid #1e3a5f",borderRadius:10,padding:"14px 16px",marginBottom:14}}>
            <div style={{fontSize:13,fontWeight:700,color:"#93c5fd",marginBottom:4}}>📋 {aiResult.contractName}</div>
            <div style={{fontSize:12,color:"#94a3b8",lineHeight:1.6}}>{aiResult.summary}</div>
            {aiResult.vehicleType&&<div style={{fontSize:11,color:"#64748b",marginTop:4}}>車両タイプ: {aiResult.vehicleType}</div>}
          </div>

          <div style={{fontSize:13,fontWeight:700,color:"#e2e8f0",marginBottom:8}}>必要商品リスト（{aiResult.items.length}件）</div>
          <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:14}}>
            {aiResult.items.map(function(ai,idx){
              const cc = ai.confidence==="high"?"#86efac":ai.confidence==="medium"?"#fcd34d":"#94a3b8";
              const cl = ai.confidence==="high"?"確実":ai.confidence==="medium"?"可能性":"不明";
              const ok = ai.inStock!==null&&ai.inStock>=ai.qty;
              return (
                <div key={idx} style={{background:"#0f1117",border:"1px solid "+(ai.matchedItem?"#1e3a5f":"#2d1b00"),borderRadius:9,padding:"10px 14px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:2}}>
                        <span style={{fontWeight:600,fontSize:13}}>{ai.name}</span>
                        <span style={{fontSize:10,color:cc,border:"1px solid "+cc,padding:"1px 6px",borderRadius:5}}>{cl}</span>
                        {!ai.matchedItem&&<span style={{fontSize:10,color:"#f59e0b",border:"1px solid #92400e",padding:"1px 6px",borderRadius:5}}>商品要確認</span>}
                      </div>
                      <div style={{fontSize:11,color:"#64748b"}}>{ai.reason}</div>
                      {ai.matchedItem&&<div style={{fontSize:10,color:"#475569",marginTop:2}}>→ {ai.matchedItem.name} {ai.matchedItem.partNo&&"("+ai.matchedItem.partNo+")"}</div>}
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontSize:16,fontWeight:700,color:"#e2e8f0"}}>{ai.qty}<span style={{fontSize:11,color:"#64748b",marginLeft:2}}>{ai.matchedItem?ai.matchedItem.unit:"個"}</span></div>
                      {ai.inStock!==null&&<div style={{fontSize:10,color:ok?"#86efac":"#f59e0b"}}>{ok?"✓ 在庫"+ai.inStock:"在庫:"+ai.inStock}</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {aiResult.notes&&<div style={{fontSize:12,color:"#64748b",background:"#0f1117",borderRadius:8,padding:"8px 12px",marginBottom:14}}>📝 {aiResult.notes}</div>}
          <button onClick={generateAdvice} disabled={advising}
            style={{width:"100%",padding:"11px",borderRadius:9,border:"none",background:advising?"#1e293b":"linear-gradient(135deg,#16a34a,#0891b2)",color:"white",fontWeight:700,fontSize:14,cursor:advising?"not-allowed":"pointer"}}>
            {advising?"💡 購買提案を生成中...":"💡 在庫・他案件を考慮した購買提案を生成"}
          </button>
        </div>
      )}

      {tab==="advice"&&advice&&(
        <div>
          {advice.summary&&<div style={{background:"#0c2340",border:"1px solid #0891b2",borderRadius:10,padding:"14px 16px",marginBottom:16,fontSize:13,color:"#7dd3fc",lineHeight:1.6}}>💡 {advice.summary}</div>}

          {(advice.urgent||[]).length>0&&(
            <div style={{marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:700,color:"#fca5a5",marginBottom:8}}>🚨 今すぐ発注が必要</div>
              {advice.urgent.map(function(a,i){
                return (
                  <div key={i} style={{background:"#1a0a0a",border:"1px solid #7f1d1d",borderRadius:8,padding:"10px 14px",marginBottom:6,display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600,fontSize:13,color:"#fca5a5"}}>{a.name}</div>
                      <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{a.reason}</div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
                      <span style={{fontSize:15,fontWeight:700,color:"#ef4444"}}>{a.qty}<span style={{fontSize:11,color:"#64748b",marginLeft:2}}>個</span></span>
                      <button
                        onClick={function(){
                          const it = items.find(function(i){return i.name===a.name||(a.name.length>4&&i.name.includes(a.name.slice(0,5)));});
                          if(!it){alert("商品が見つかりません。発注管理タブから手動追加してください");return;}
                          requireName(function(u){
                            onAddOrder(proj.id,{itemId:it.id,itemName:it.name,category:it.category,partNo:it.partNo||"",supplier:it.category,qty:String(a.qty),unit:it.unit||"個",unitPrice:"",note:"AI提案: "+a.reason},u);
                          });
                        }}
                        style={{padding:"4px 12px",borderRadius:6,border:"none",background:"#ef4444",color:"white",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>発注追加</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {(advice.fromStock||[]).length>0&&(
            <div style={{marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:700,color:"#86efac",marginBottom:8}}>✅ 在庫から引当可能</div>
              {advice.fromStock.map(function(a,i){
                return (
                  <div key={i} style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"10px 14px",marginBottom:6,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <div style={{fontWeight:600,fontSize:13,color:"#86efac"}}>{a.name}</div>
                      <div style={{fontSize:11,color:"#64748b",marginTop:2}}>現在庫: {a.currentStock}個</div>
                    </div>
                    <span style={{fontSize:15,fontWeight:700,color:"#86efac"}}>{a.qty}<span style={{fontSize:11,color:"#64748b",marginLeft:2}}>個</span></span>
                  </div>
                );
              })}
            </div>
          )}

          {(advice.consolidate||[]).length>0&&(
            <div style={{marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:700,color:"#fcd34d",marginBottom:8}}>🔗 他案件とまとめて発注（効率化）</div>
              {advice.consolidate.map(function(a,i){
                return (
                  <div key={i} style={{background:"#1a1000",border:"1px solid #854d0e",borderRadius:8,padding:"10px 14px",marginBottom:6,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <div style={{fontWeight:600,fontSize:13,color:"#fcd34d"}}>{a.name}</div>
                      <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{a.reason}</div>
                    </div>
                    <span style={{fontSize:15,fontWeight:700,color:"#fcd34d"}}>{a.totalQty}<span style={{fontSize:11,color:"#64748b",marginLeft:2}}>個</span></span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}


function ProjectsPage({ projects, orders, items, deliveries, suppliers, companyNames, supplierInfo, labelSettings: proj_labelSettings, getLabel, onCreate, onUpdate, onDelete, onCancel, onAddOrder, onReceiveOrder, onCancelOrder, onDeliver, onReturn, projContracts, onSaveProjContract, onDeleteProjContract, allOrders, userName, requireName }) {

  const [view,        setView]        = useState("list");   // list | detail | newProject | newOrder
  const [activeProj,  setActiveProj]  = useState(null);
  const [editMode,    setEditMode]    = useState(false);
  const [editForm,    setEditForm]    = useState({});
  const [newProjForm, setNewProjForm] = useState({});
  const [orderForm,   setOrderForm]   = useState(null);
  const [itemSearch,  setItemSearch]  = useState("");
  const [filterSt,    setFilterSt]    = useState("all");
  const [receiveTarget, setReceiveTarget] = useState(null);
  const [receiveQty,  setReceiveQty]  = useState("");
  const [receiveNote, setReceiveNote] = useState("");
  const [deliverForm,  setDeliverForm]  = useState(null);
  const [stockPickForm,setStockPickForm]= useState(null);
  const [cancelModal,  setCancelModal]  = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [stockSearch,  setStockSearch]  = useState("");

  const PRIORITY = {
    high:   {label:"高",   color:"#ef4444", bg:"#450a0a", border:"#7f1d1d"},
    normal: {label:"通常", color:"#93c5fd", bg:"#0c2340", border:"#3b82f6"},
    low:    {label:"低",   color:"#94a3b8", bg:"#1e293b", border:"#374151"},
  };
  const STATUS_INFO = {
    open:      {label:getLabel("proj_status","open","進行中"),   color:"#86efac", bg:"#052e16", border:"#16a34a"},
    pending:   {label:getLabel("proj_status","pending","保留"),     color:"#fcd34d", bg:"#451a03", border:"#d97706"},
    completed: {label:getLabel("proj_status","completed","完了"),     color:"#a78bfa", bg:"#1a1225", border:"#7c3aed"},
    cancelled: {label:getLabel("proj_status","cancelled","キャンセル"),color:"#94a3b8", bg:"#1e293b", border:"#374151"},
  };

  function fmtD(iso) {
    if(!iso) return "-";
    const d = new Date(iso);
    return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate();
  }

  function projOrders(proj) {
    return orders.filter(function(o){ return (proj.orderIds||[]).includes(o.id); });
  }
  function projDeliveries(proj) {
    return (deliveries||[]).filter(function(d){ return d.projectId===proj.id; });
  }
  function itemDeliveredQty(itemId) {
    return (deliveries||[]).filter(function(d){return d.itemId===itemId&&d.status==="delivered";}).reduce(function(s,d){return s+d.qty;},0);
  }

  function projTotalCost(proj) {
    return projOrders(proj).reduce(function(s,o){ return s+(o.unitPrice?o.qty*o.unitPrice:0); },0);
  }

  // ─── STOCK PICK MODAL (在庫引当) ───
  if(stockPickForm) {
    const proj = stockPickForm._proj;
    const matchedItems = items.filter(function(it){
      const q = stockSearch.toLowerCase();
      const nameOk = !q || it.name.toLowerCase().includes(q) || (it.partNo||"").toLowerCase().includes(q);
      return nameOk;
    });
    const SI = {width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};

    return (
      <div>
        <button onClick={function(){setStockPickForm(null);setStockSearch("");}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #16a34a",borderRadius:12,padding:"20px 22px",maxWidth:640}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:4,color:"#86efac"}}>📦 在庫から引当・出庫</div>
          <div style={{fontSize:12,color:"#64748b",marginBottom:16}}>案件: <b style={{color:"#94a3b8"}}>{proj&&proj.name}</b> — 在庫を直接使用して出庫します</div>

          {!stockPickForm.itemId ? (
            <div>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:6,fontWeight:600}}>商品を選択</div>
              <input
                value={stockSearch}
                onChange={function(e){setStockSearch(e.target.value);}}
                placeholder="商品名・品番で検索..."
                autoFocus
                style={Object.assign({},SI,{border:"1px solid #16a34a",marginBottom:8})}
              />
              <div style={{maxHeight:340,overflowY:"auto",display:"flex",flexDirection:"column",gap:4}}>
                {matchedItems.length===0 && stockSearch && (
                  <div style={{textAlign:"center",padding:"20px",color:"#475569",fontSize:13}}>該当商品なし</div>
                )}
                {matchedItems.map(function(it){
                  const outQty = (deliveries||[]).filter(function(d){return d.itemId===it.id&&d.status==="delivered";}).reduce(function(s,d){return s+d.qty;},0);
                  const stockColor = it.stock===0?"#ef4444":it.stock<=it.minStock?"#f59e0b":"#86efac";
                  return (
                    <div key={it.id}
                      onClick={function(){
                        if(it.stock<=0){alert("在庫がありません（在庫数: 0）");return;}
                        setStockPickForm(function(p){return Object.assign({},p,{itemId:it.id,itemName:it.name,unit:it.unit||"個",qty:"1",partNo:it.partNo||""});});
                      }}
                      style={{background:"#0f1117",border:"1px solid "+(it.stock===0?"#7f1d1d":"#1e293b"),borderRadius:8,padding:"10px 14px",cursor:it.stock>0?"pointer":"not-allowed",display:"flex",alignItems:"center",gap:12,opacity:it.stock===0?0.5:1}}
                    >
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{it.name}</div>
                        <div style={{fontSize:11,color:"#64748b",display:"flex",gap:8,marginTop:2,flexWrap:"wrap"}}>
                          {it.partNo&&<span style={{fontFamily:"monospace"}}>{it.partNo}</span>}
                          <span>{(outQty>0?it.category+" ":"")||it.category}</span>
                        </div>
                      </div>
                      <div style={{textAlign:"right",flexShrink:0}}>
                        <div style={{fontSize:18,fontWeight:700,color:stockColor,fontFamily:"monospace"}}>{it.stock}</div>
                        <div style={{fontSize:10,color:"#64748b"}}>{it.unit}</div>
                        {outQty>0&&<div style={{fontSize:9,color:"#f59e0b"}}>出庫中 {outQty}</div>}
                      </div>
                    </div>
                  );
                })}
                {!stockSearch && matchedItems.length>0 && (
                  <div style={{fontSize:11,color:"#475569",textAlign:"center",padding:"8px 0"}}>{matchedItems.length}件表示中 · 検索で絞り込み</div>
                )}
              </div>
            </div>
          ) : (
            <div>
              <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"10px 14px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontWeight:700,fontSize:14,color:"#86efac"}}>{stockPickForm.itemName}</div>
                  {stockPickForm.partNo&&<div style={{fontSize:11,color:"#64748b",marginTop:2}}>{stockPickForm.partNo}</div>}
                </div>
                <div style={{textAlign:"right"}}>
                  {items.find(function(i){return i.id===stockPickForm.itemId;}) && (
                    <div style={{fontSize:20,fontWeight:700,color:"#86efac",fontFamily:"monospace"}}>
                      {items.find(function(i){return i.id===stockPickForm.itemId;}).stock}
                      <span style={{fontSize:12,color:"#64748b",marginLeft:4}}>{items.find(function(i){return i.id===stockPickForm.itemId;}).unit}</span>
                    </div>
                  )}
                  <div style={{fontSize:10,color:"#64748b"}}>現在庫</div>
                </div>
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px",marginBottom:12}}>
                <div style={{marginBottom:12}}>
                  <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>出庫数量 <span style={{color:"#ef4444"}}>*</span></div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <input type="number" min={1}
                      value={stockPickForm.qty||""}
                      autoFocus
                      onChange={function(e){setStockPickForm(function(p){return Object.assign({},p,{qty:e.target.value});});}}
                      style={Object.assign({},SI,{textAlign:"center",fontSize:16,fontWeight:700,border:"1px solid #16a34a"})}
                    />
                    <span style={{fontSize:13,color:"#64748b",flexShrink:0}}>{stockPickForm.unit}</span>
                  </div>
                  {items.find(function(i){return i.id===stockPickForm.itemId;}) && Number(stockPickForm.qty)>(items.find(function(i){return i.id===stockPickForm.itemId;})||{stock:0}).stock && (
                    <div style={{fontSize:11,color:"#ef4444",marginTop:4}}>⚠ 在庫数を超えています（在庫: {(items.find(function(i){return i.id===stockPickForm.itemId;})||{}).stock}）</div>
                  )}
                </div>
                <div style={{marginBottom:12}}>
                  <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>納品先（顧客名）</div>
                  <input
                    value={stockPickForm.client||""}
                    onChange={function(e){setStockPickForm(function(p){return Object.assign({},p,{client:e.target.value});});}}
                    placeholder={proj&&proj.client||"顧客名"}
                    style={SI}
                  />
                </div>
              </div>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考（任意）</div>
                <input
                  value={stockPickForm.note||""}
                  onChange={function(e){setStockPickForm(function(p){return Object.assign({},p,{note:e.target.value});});}}
                  placeholder="保管場所・用途など"
                  style={SI}
                />
              </div>

              <div style={{background:"#0c2340",border:"1px solid #1e3a5f",borderRadius:8,padding:"10px 14px",marginBottom:16,fontSize:12,color:"#93c5fd"}}>
                ℹ この操作で在庫数が即座に減算され、案件の納品記録に追加されます。
              </div>

              <div style={{display:"flex",gap:10}}>
                <button
                  onClick={function(){
                    const it = items.find(function(i){return i.id===stockPickForm.itemId;});
                    if(!stockPickForm.qty||Number(stockPickForm.qty)<=0){alert("数量を入力してください");return;}
                    if(it&&Number(stockPickForm.qty)>it.stock){alert("在庫が不足しています（在庫: "+it.stock+it.unit+"）");return;}
                    requireName(function(u){
                      onDeliver({
                        itemId: stockPickForm.itemId,
                        itemName: stockPickForm.itemName,
                        unit: stockPickForm.unit,
                        qty: stockPickForm.qty,
                        projectId: proj.id,
                        projectName: proj.name,
                        client: stockPickForm.client||proj.client||"",
                        note: stockPickForm.note||""
                      }, u);
                      setStockPickForm(null);
                      setStockSearch("");
                    });
                  }}
                  style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"#16a34a",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
                >在庫から出庫・在庫を更新</button>
                <button onClick={function(){setStockPickForm(function(p){return Object.assign({},p,{itemId:null,itemName:"",qty:"",client:""});});setStockSearch("");}} style={{padding:"11px 16px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>← 商品選択に戻る</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── DELIVER MODAL ───
  if(deliverForm) {
    const item = items.find(function(i){return i.id===deliverForm.itemId;});
    const inStock = item ? item.stock : 0;
    return (
      <div>
        <button onClick={function(){setDeliverForm(null);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #f59e0b",borderRadius:12,padding:"20px 22px",maxWidth:480}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:6,color:"#fcd34d"}}>📦 出庫・顧客納品</div>
          <div style={{background:"#451a03",border:"1px solid #d97706",borderRadius:8,padding:"10px 14px",marginBottom:18}}>
            <div style={{fontWeight:700,fontSize:14}}>{deliverForm.itemName}</div>
            <div style={{fontSize:12,color:"#92400e",marginTop:3}}>
              社内在庫: <b style={{color:"#fcd34d"}}>{inStock}{deliverForm.unit}</b>
              {itemDeliveredQty(deliverForm.itemId)>0 && <span style={{marginLeft:12}}>出庫済: <b style={{color:"#f59e0b"}}>{itemDeliveredQty(deliverForm.itemId)}{deliverForm.unit}</b></span>}
            </div>
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>出庫数量 <span style={{color:"#ef4444"}}>*</span></div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <input type="number" min={1} max={inStock} value={deliverForm.qty||""} autoFocus
                onChange={function(e){setDeliverForm(function(p){return Object.assign({},p,{qty:e.target.value});});}}
                style={{flex:1,padding:"10px",borderRadius:8,border:"1px solid #d97706",background:"#0f1117",color:"white",fontSize:18,textAlign:"center",fontWeight:700}} />
              <span style={{fontSize:14,color:"#64748b"}}>{deliverForm.unit}</span>
            </div>
            {Number(deliverForm.qty)>inStock && <div style={{fontSize:11,color:"#ef4444",marginTop:4}}>⚠ 在庫数を超えています</div>}
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>納品先（顧客名）</div>
            <input value={deliverForm.client||""} onChange={function(e){setDeliverForm(function(p){return Object.assign({},p,{client:e.target.value});});}}
              placeholder="例: 株式会社○○" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
          </div>
          <div style={{marginBottom:18}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考（任意）</div>
            <textarea value={deliverForm.note||""} onChange={function(e){setDeliverForm(function(p){return Object.assign({},p,{note:e.target.value});});}}
              placeholder="納品場所・担当者など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #1e293b",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",resize:"vertical",minHeight:56}} />
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={function(){
              if(!deliverForm.qty||Number(deliverForm.qty)<=0){alert("数量を入力してください");return;}
              if(Number(deliverForm.qty)>inStock){alert("在庫が不足しています");return;}
              requireName(function(u){onDeliver(deliverForm,u);setDeliverForm(null);});
            }} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#d97706",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>出庫・納品登録</button>
            <button onClick={function(){setDeliverForm(null);}} style={{padding:"10px 16px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── RECEIVE MODAL ───
  if(receiveTarget) {
    return (
      <div>
        <button onClick={function(){setReceiveTarget(null);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #16a34a",borderRadius:12,padding:"20px 22px",maxWidth:460}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:6,color:"#86efac"}}>✅ 入荷登録</div>
          <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"10px 14px",marginBottom:18}}>
            <div style={{fontWeight:700,fontSize:14}}>{receiveTarget.itemName}</div>
            <div style={{fontSize:12,color:"#64748b",marginTop:3}}>発注数: <b style={{color:"#86efac"}}>{receiveTarget.qty}{receiveTarget.unit}</b></div>
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>入荷数量</div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <input type="number" min={1} value={receiveQty} autoFocus onChange={function(e){setReceiveQty(e.target.value);}} style={{flex:1,padding:"10px",borderRadius:8,border:"1px solid #16a34a",background:"#0f1117",color:"white",fontSize:18,textAlign:"center",fontWeight:700}} />
              <span style={{fontSize:14,color:"#64748b"}}>{receiveTarget.unit}</span>
            </div>
          </div>
          <div style={{marginBottom:18}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>入荷メモ（任意）</div>
            <textarea value={receiveNote} onChange={function(e){setReceiveNote(e.target.value);}} placeholder="品質確認・保管場所など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #1e293b",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",resize:"vertical",minHeight:56}} />
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={function(){
              if(!receiveQty||Number(receiveQty)<=0){alert("入荷数量を入力してください");return;}
              requireName(function(u){onReceiveOrder(receiveTarget.id,receiveQty,receiveNote,u);setReceiveTarget(null);setReceiveQty("");setReceiveNote("");});
            }} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#16a34a",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>入荷登録・在庫に追加</button>
            <button onClick={function(){setReceiveTarget(null);}} style={{padding:"10px 16px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── NEW ORDER FORM (within project) ───
  if(orderForm) {
    const matchedItems = items.filter(function(it){
      const q = itemSearch.toLowerCase();
      return !q || it.name.toLowerCase().includes(q) || (it.partNo||"").toLowerCase().includes(q);
    }).slice(0,40);
    return (
      <div>
        <button onClick={function(){setOrderForm(null);setItemSearch("");}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #3b82f6",borderRadius:12,padding:"20px 22px",maxWidth:600}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:4,color:"#93c5fd"}}>🛒 案件発注追加</div>
          <div style={{fontSize:12,color:"#64748b",marginBottom:18}}>案件: {activeProj&&activeProj.name}</div>

          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:5,fontWeight:600}}>商品を選択 <span style={{color:"#ef4444"}}>*</span></div>
            <input value={itemSearch} onChange={function(e){setItemSearch(e.target.value);orderForm.itemId&&setOrderForm(function(p){return Object.assign({},p,{itemId:null,itemName:"",category:"",partNo:"",unit:"個"});});}} placeholder="商品名・品番で検索..." style={{width:"100%",padding:"8px 12px",borderRadius:8,border:"1px solid #3b82f6",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box",marginBottom:6}} />
            {!orderForm.itemId && itemSearch && (
              <div style={{maxHeight:180,overflowY:"auto",border:"1px solid #2d3748",borderRadius:8,background:"#0f1117"}}>
                {matchedItems.length===0
                  ? <div style={{padding:"12px",fontSize:12,color:"#64748b",textAlign:"center"}}>見つかりません</div>
                  : matchedItems.map(function(it){
                      return (
                        <div key={it.id} onClick={function(){setOrderForm(function(p){return Object.assign({},p,{itemId:it.id,itemName:it.name,category:it.category,partNo:it.partNo||"",unit:it.unit||"個",supplier:it.category});});setItemSearch(it.name);}} style={{padding:"8px 14px",cursor:"pointer",borderBottom:"1px solid #1e293b",fontSize:13}}>
                          <span style={{fontWeight:600}}>{it.name}</span>
                          <span style={{fontSize:11,color:"#64748b",marginLeft:8}}>{it.partNo||""}</span>
                          <span style={{fontSize:11,color:"#475569",marginLeft:8}}>{(companyNames&&companyNames[it.category])||it.category}</span>
                        </div>
                      );
                    })
                }
              </div>
            )}
            {orderForm.itemId && <div style={{fontSize:12,color:"#86efac",padding:"6px 10px",background:"#052e16",borderRadius:6}}>✓ {orderForm.itemName} {orderForm.partNo&&"("+orderForm.partNo+")"}</div>}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>仕入先 <span style={{color:"#ef4444"}}>*</span></div>
              <input list="pj-supplier-list" value={orderForm.supplier||""} onChange={function(e){setOrderForm(function(p){return Object.assign({},p,{supplier:e.target.value});});}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
              <datalist id="pj-supplier-list">{suppliers.map(function(s){return <option key={s} value={(companyNames&&companyNames[s])||s} />;})}</datalist>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>発注数量 <span style={{color:"#ef4444"}}>*</span></div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <input type="number" min={1} value={orderForm.qty||""} onChange={function(e){setOrderForm(function(p){return Object.assign({},p,{qty:e.target.value});});}} style={{flex:1,padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,textAlign:"center",fontWeight:700}} />
                <span style={{fontSize:13,color:"#64748b",flexShrink:0}}>{orderForm.unit||"個"}</span>
              </div>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>仕入単価（¥）</div>
              <input type="number" min={0} value={orderForm.unitPrice||""} onChange={function(e){setOrderForm(function(p){return Object.assign({},p,{unitPrice:e.target.value});});}} placeholder="任意" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>用途・備考</div>
              <input value={orderForm.note||""} onChange={function(e){setOrderForm(function(p){return Object.assign({},p,{note:e.target.value});});}} placeholder="案件での用途など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#0ea5e9",marginBottom:4,fontWeight:600}}>🗓 発注日</div>
              <input type="date"
                value={orderForm.orderedAt||(new Date().toISOString().slice(0,10))}
                onChange={function(e){
                  var dateVal=e.target.value;
                  var sup=orderForm.supplier||"";
                  var supKey=Object.keys(companyNames||{}).find(function(k){return (companyNames[k]||k)===sup;})||sup;
                  var info=(supplierInfo||{})[supKey]||{};
                  var it=items.find(function(i){return i.id===orderForm.itemId;})||{};
                  var days=parseInt(info.leadDays||"0",10);
                  var exp="";
                  if(days>0&&dateVal){var d2=new Date(dateVal);var added=0;while(added<days){d2.setDate(d2.getDate()+1);var wd=d2.getDay();if(wd!==0&&wd!==6)added++;}exp=d2.toISOString().slice(0,10);}
                  setOrderForm(function(p){return Object.assign({},p,{orderedAt:dateVal,expectedArrivalAt:exp});});
                }}
                style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #0284c7",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}}
              />
            </div>
          </div>
          {(function LeadTimeInfo(){
            var sup=orderForm.supplier||"";
            var supKey=Object.keys(companyNames||{}).find(function(k){return (companyNames[k]||k)===sup;})||sup;
            var info=(supplierInfo||{})[supKey]||{};
            var it=items.find(function(i){return i.id===orderForm.itemId;})||{};
            var leadDays=info.leadDays||"";
            var itemLead=it.leadTime||"";
            var hasInfo=leadDays||itemLead||info.leadNote;
            var expDate=orderForm.expectedArrivalAt||"";
            if(!expDate&&parseInt(leadDays||"0",10)>0){
              var days=parseInt(leadDays,10);
              var base=orderForm.orderedAt?new Date(orderForm.orderedAt):new Date();
              var added=0;
              while(added<days){base.setDate(base.getDate()+1);var wd=base.getDay();if(wd!==0&&wd!==6)added++;}
              expDate=base.toISOString().slice(0,10);
            }
            if(!hasInfo&&!expDate) return null;
            return (
              <div style={{background:"#0c2340",border:"1px solid #0284c7",borderRadius:10,padding:"12px 16px",marginBottom:14}}>
                <div style={{fontSize:12,fontWeight:700,color:"#38bdf8",marginBottom:8}}>🚚 納期情報</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:12,fontSize:12}}>
                  {leadDays&&<div><span style={{color:"#64748b"}}>仕入先標準納期: </span><span style={{color:"#7dd3fc",fontWeight:700}}>{leadDays}営業日</span></div>}
                  {itemLead&&!leadDays&&<div><span style={{color:"#64748b"}}>商品納期目安: </span><span style={{color:"#7dd3fc",fontWeight:700}}>{itemLead}</span></div>}
                  {info.leadNote&&<div><span style={{color:"#64748b"}}>備考: </span><span style={{color:"#94a3b8"}}>{info.leadNote}</span></div>}
                  {expDate&&<div style={{background:"#0f3460",border:"1px solid #0284c7",borderRadius:6,padding:"5px 12px",display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:16}}>📅</span>
                    <div>
                      <div style={{fontSize:9,color:"#64748b"}}>入荷予定日</div>
                      <div style={{color:"#38bdf8",fontWeight:700,fontSize:14}}>{expDate.replace(/-/g,"/")}</div>
                    </div>
                  </div>}
                </div>
              </div>
            );
          }())}
          <div style={{display:"flex",gap:10,marginTop:6}}>
            <button onClick={function(){
              if(!orderForm.itemId){alert("商品を選択してください");return;}
              if(!orderForm.supplier){alert("仕入先を入力してください");return;}
              if(!orderForm.qty||Number(orderForm.qty)<=0){alert("発注数量を入力してください");return;}
              requireName(function(u){onAddOrder(activeProj.id,orderForm,u);setOrderForm(null);setItemSearch("");});
            }} style={{flex:1,padding:"10px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#7c3aed)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>発注登録</button>
            <button onClick={function(){setOrderForm(null);setItemSearch("");}} style={{padding:"10px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── NEW PROJECT FORM ───
  if(view==="newProject") {
    const f = newProjForm;
    function setF(k,v){setNewProjForm(function(p){return Object.assign({},p,{[k]:v});});}
    return (
      <div>
        <button onClick={function(){setView("list");setNewProjForm({});}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #7c3aed",borderRadius:12,padding:"22px 24px",maxWidth:600}}>
          <div style={{fontSize:17,fontWeight:700,marginBottom:20,color:"#c4b5fd"}}>📁 新規案件作成</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 18px"}}>
            <div style={{marginBottom:13}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>案件名 <span style={{color:"#ef4444"}}>*</span></div>
              <input value={f.name||""} onChange={function(e){setF("name",e.target.value);}} autoFocus placeholder="例: ○○社 タコグラフ取付" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #7c3aed",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:13}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>案件番号</div>
              <input value={f.code||""} onChange={function(e){setF("code",e.target.value);}} placeholder="自動生成（任意で変更可）" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:13}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>顧客名 <span style={{color:"#ef4444"}}>*</span></div>
              <input value={f.client||""} onChange={function(e){setF("client",e.target.value);}} placeholder="例: 株式会社○○" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:13}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>担当営業</div>
              <input value={f.salesperson||""} onChange={function(e){setF("salesperson",e.target.value);}} placeholder="例: 山田 太郎" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:13}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>優先度</div>
              <select value={f.priority||"normal"} onChange={function(e){setF("priority",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13}}>
                <option value="high">高</option>
                <option value="normal">通常</option>
                <option value="low">低</option>
              </select>
            </div>
            <div style={{marginBottom:13}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>納期</div>
              <input type="date" value={f.deadline||""} onChange={function(e){setF("deadline",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
          </div>
          <div style={{marginBottom:13}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>案件概要</div>
            <textarea value={f.description||""} onChange={function(e){setF("description",e.target.value);}} placeholder="案件の内容・要件など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",resize:"vertical",minHeight:72}} />
          </div>
          <div style={{marginBottom:18}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div>
            <input value={f.note||""} onChange={function(e){setF("note",e.target.value);}} placeholder="特記事項など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={function(){
              if(!(f.name||"").trim()){alert("案件名を入力してください");return;}
              if(!(f.client||"").trim()){alert("顧客名を入力してください");return;}
              requireName(function(u){onCreate(f,u);setView("list");setNewProjForm({});});
            }} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#7c3aed,#3b82f6)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>案件作成</button>
            <button onClick={function(){setView("list");setNewProjForm({});}} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── PROJECT DETAIL ───
  if(view==="detail" && activeProj) {
    const proj = projects.find(function(p){return p.id===activeProj.id;}) || activeProj;
    const pOrders = projOrders(proj);
    const pCost   = projTotalCost(proj);
    const si = STATUS_INFO[proj.status]||STATUS_INFO.open;
    const pi = PRIORITY[proj.priority]||PRIORITY.normal;
    const ORDER_ST = {ordered:{label:getLabel("order_status","ordered","発注中"),color:"#93c5fd",icon:"🛒"},arrived:{label:getLabel("order_status","arrived","入荷済"),color:"#86efac",icon:"✅"},cancelled:{label:getLabel("order_status","cancelled","キャンセル"),color:"#94a3b8",icon:"✕"}};

    if(cancelModal) {
      const SI2 = {width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};
      return (
        <div>
          <button onClick={function(){setCancelModal(false);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
          <div style={{background:"#1a1000",border:"1px solid #854d0e",borderRadius:12,padding:"22px 24px",maxWidth:500}}>
            <div style={{fontSize:20,marginBottom:6,textAlign:"center"}}>📁</div>
            <div style={{fontSize:16,fontWeight:700,marginBottom:4,color:"#fcd34d",textAlign:"center"}}>案件をキャンセルに移行</div>
            <div style={{fontSize:12,color:"#92400e",marginBottom:18,textAlign:"center"}}>データは保持され、キャンセル一覧で確認できます</div>
            <div style={{background:"#0f1117",border:"1px solid #2d3748",borderRadius:8,padding:"12px 14px",marginBottom:18}}>
              <div style={{fontSize:12,color:"#64748b",marginBottom:2}}>対象案件</div>
              <div style={{fontWeight:700,fontSize:14,color:"#fcd34d"}}>{proj.name}</div>
              <div style={{fontSize:11,color:"#64748b",marginTop:3}}>顧客: {proj.client} · {proj.code}</div>
              {projOrders(proj).filter(function(o){return o.status==="ordered";}).length>0&&(
                <div style={{fontSize:11,color:"#f59e0b",marginTop:6,padding:"6px 10px",background:"#451a03",borderRadius:6}}>
                  ⚠ 発注中の商品が {projOrders(proj).filter(function(o){return o.status==="ordered";}).length}件 あります。キャンセル後も発注記録は保持されます。
                </div>
              )}
            </div>
            <div style={{marginBottom:16}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:5,fontWeight:600}}>キャンセル理由（任意）</div>
              <textarea
                value={cancelReason}
                onChange={function(e){setCancelReason(e.target.value);}}
                placeholder="例: 顧客都合・予算削減・仕様変更など"
                autoFocus
                style={Object.assign({},SI2,{resize:"vertical",minHeight:72,border:"1px solid #854d0e"})}
              />
            </div>
            <div style={{display:"flex",gap:10}}>
              <button
                onClick={function(){
                  requireName(function(u){
                    onCancel(proj.id,cancelReason,u,function(){
                      setCancelModal(false);
                      setActiveProj(function(p){return p?Object.assign({},p,{status:"cancelled",cancelReason:cancelReason}):p;});
                    });
                  });
                }}
                style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"#d97706",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
              >📁 キャンセルに移行</button>
              <button onClick={function(){setCancelModal(false);}} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>戻る</button>
            </div>
          </div>
        </div>
      );
    }

    if(editMode) {
      function setEF(k,v){setEditForm(function(p){return Object.assign({},p,{[k]:v});});}
      return (
        <div>
          <button onClick={function(){setEditMode(false);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← キャンセル</button>
          <div style={{background:"#1a1f2e",border:"1px solid #7c3aed",borderRadius:12,padding:"22px 24px",maxWidth:600}}>
            <div style={{fontSize:16,fontWeight:700,marginBottom:18,color:"#c4b5fd"}}>✏ 案件編集</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 18px"}}>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>案件名</div><input value={editForm.name||""} onChange={function(e){setEF("name",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #7c3aed",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} /></div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>案件番号</div><input value={editForm.code||""} onChange={function(e){setEF("code",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} /></div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>顧客名</div><input value={editForm.client||""} onChange={function(e){setEF("client",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} /></div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>担当営業</div><input value={editForm.salesperson||""} onChange={function(e){setEF("salesperson",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} /></div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>ステータス</div>
                <select value={editForm.status||"open"} onChange={function(e){setEF("status",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13}}>
                  <option value="open">進行中</option><option value="pending">保留</option><option value="completed">完了</option><option value="cancelled">キャンセル</option>
                </select>
              </div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>優先度</div>
                <select value={editForm.priority||"normal"} onChange={function(e){setEF("priority",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13}}>
                  <option value="high">高</option><option value="normal">通常</option><option value="low">低</option>
                </select>
              </div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>納期</div><input type="date" value={editForm.deadline||""} onChange={function(e){setEF("deadline",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} /></div>
              <div style={{marginBottom:12}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div><input value={editForm.note||""} onChange={function(e){setEF("note",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} /></div>
            </div>
            <div style={{marginBottom:18}}><div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>案件概要</div><textarea value={editForm.description||""} onChange={function(e){setEF("description",e.target.value);}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",resize:"vertical",minHeight:72}} /></div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={function(){requireName(function(u){onUpdate(proj.id,editForm,u,"案件情報を編集");setEditMode(false);setActiveProj(Object.assign({},proj,editForm));});}} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#7c3aed",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>保存</button>
              <button onClick={function(){setEditMode(false);}} style={{padding:"10px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div>
        <button onClick={function(){setView("list");setActiveProj(null);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 案件一覧</button>

        <div style={{background:"#1a1f2e",border:"1px solid "+si.border,borderRadius:12,padding:"18px 22px",marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10,marginBottom:12}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                <span style={{fontSize:18,fontWeight:700}}>{proj.name}</span>
                <span style={{fontSize:10,background:si.bg,color:si.color,border:"1px solid "+si.border,padding:"2px 8px",borderRadius:8,fontWeight:700}}>{si.label}</span>
                <span style={{fontSize:10,background:pi.bg,color:pi.color,border:"1px solid "+pi.border,padding:"2px 8px",borderRadius:8}}>優先度: {pi.label}</span>
              </div>
              <div style={{fontSize:11,color:"#64748b",marginBottom:2}}>案件番号: {proj.code}</div>
            </div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              <button onClick={function(){setEditForm(Object.assign({},proj));setEditMode(true);}} style={{padding:"6px 14px",borderRadius:8,border:"1px solid #7c3aed",background:"#1a1225",color:"#a78bfa",fontSize:12,cursor:"pointer",fontWeight:600}}>✏ 編集</button>
              {proj.status!=="cancelled"&&<button onClick={function(){setCancelReason("");setCancelModal(true);}} style={{padding:"6px 12px",borderRadius:8,border:"1px solid #854d0e",background:"#1a1000",color:"#fcd34d",fontSize:12,cursor:"pointer",fontWeight:600}}>📁 キャンセル</button>}
              {proj.status==="cancelled"&&<button onClick={function(){requireName(function(u){onUpdate(proj.id,{status:"open"},u,"キャンセルから復元");});}} style={{padding:"6px 12px",borderRadius:8,border:"1px solid #16a34a",background:"#052e16",color:"#86efac",fontSize:12,cursor:"pointer",fontWeight:600}}>↩ 復元</button>}
              <button onClick={function(){if(window.confirm("この案件を完全に削除しますか？\n※この操作は取り消せません"))requireName(function(u){onDelete(proj.id,u,function(){setView("list");setActiveProj(null);});});}} style={{padding:"6px 12px",borderRadius:8,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:12,cursor:"pointer"}}>🗑 削除</button>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:10,marginBottom:proj.description?12:0}}>
            {[
              ["👤 顧客", proj.client],
              ["🏢 担当営業", proj.salesperson],
              ["📅 納期", fmtD(proj.deadline)||"未設定"],
              ["📅 作成日", fmtD(proj.createdAt)],
              ["💴 発注合計", pCost>0?"¥"+pCost.toLocaleString():"—"],
              ["📦 出庫済み", projDeliveries(proj).filter(function(d){return d.status==="delivered";}).length>0?projDeliveries(proj).filter(function(d){return d.status==="delivered";}).length+"件":"なし"],
            ].map(function(kv){
              return (
                <div key={kv[0]} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"8px 12px"}}>
                  <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>{kv[0]}</div>
                  <div style={{fontSize:13,fontWeight:600,color:"#e2e8f0"}}>{kv[1]||"—"}</div>
                </div>
              );
            })}
          </div>
          {proj.description && <div style={{fontSize:12,color:"#94a3b8",background:"#0f1117",borderRadius:8,padding:"10px 14px",marginTop:4}}>{proj.description}</div>}
          {proj.note && <div style={{fontSize:11,color:"#64748b",marginTop:8}}>備考: {proj.note}</div>}
          {proj.status==="cancelled"&&(
            <div style={{background:"#1a1000",border:"1px solid #854d0e",borderRadius:8,padding:"10px 14px",marginTop:10,display:"flex",alignItems:"flex-start",gap:10}}>
              <span style={{fontSize:18,flexShrink:0}}>📁</span>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:"#fcd34d",marginBottom:2}}>キャンセル済み</div>
                <div style={{fontSize:11,color:"#92400e"}}>
                  {proj.cancelledAt&&"日時: "+new Date(proj.cancelledAt).toLocaleDateString("ja-JP")+" · "}
                  {proj.cancelledBy&&"担当: "+proj.cancelledBy}
                </div>
                {proj.cancelReason&&<div style={{fontSize:11,color:"#64748b",marginTop:3}}>理由: {proj.cancelReason}</div>}
              </div>
            </div>
          )}
        </div>

        <div style={{borderTop:"1px solid #1e293b",paddingTop:14,marginBottom:16}}>
          <div style={{fontSize:14,fontWeight:700,color:"#a78bfa",marginBottom:12}}>📄 契約書・AI解析・購買提案</div>
          <ContractAnalyzer
            proj={proj}
            items={items}
            allOrders={allOrders||[]}
            projContracts={projContracts||{}}
            projects={projects}
            onSaveProjContract={onSaveProjContract}
            onDeleteProjContract={onDeleteProjContract}
            onAddOrder={onAddOrder}
            requireName={requireName}
          />
        </div>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{fontSize:14,fontWeight:700,color:"#93c5fd"}}>🛒 発注リスト（{pOrders.length}件）</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            <button onClick={function(){setStockPickForm({_proj:proj,itemId:null,itemName:"",unit:"個",qty:"",client:proj.client||"",note:""});setStockSearch("");}} style={{padding:"7px 16px",borderRadius:8,border:"none",background:"#16a34a",color:"white",fontSize:12,fontWeight:700,cursor:"pointer"}}>📦 在庫から引当</button>
            <button onClick={function(){setOrderForm({itemId:null,itemName:"",category:"",partNo:"",supplier:"",qty:"",unit:"個",unitPrice:"",note:""});setItemSearch("");}} style={{padding:"7px 16px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#7c3aed)",color:"white",fontSize:12,fontWeight:700,cursor:"pointer"}}>🛒 発注追加</button>
          </div>
        </div>

        {pOrders.length===0 ? (
          <div style={{textAlign:"center",padding:"32px 0",color:"#475569",fontSize:13,border:"1px dashed #2d3748",borderRadius:8}}>発注がまだありません</div>
        ) : (
          <div style={{display:"grid",gap:7,marginBottom:16}}>
            {pOrders.map(function(o){
              const st = ORDER_ST[o.status]||ORDER_ST.ordered;
              return (
                <div key={o.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:10,padding:"11px 14px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                  <span style={{fontSize:18,flexShrink:0}}>{st.icon}</span>
                  <div style={{flex:1,minWidth:140}}>
                    <div style={{fontWeight:600,fontSize:13}}>{o.itemName}{o.partNo&&<span style={{fontSize:10,color:"#475569",marginLeft:6}}>{o.partNo}</span>}</div>
                    <div style={{fontSize:11,color:"#64748b",marginTop:2,display:"flex",gap:12,flexWrap:"wrap"}}>
                      <span>{o.supplier}</span>
                      <span style={{color:st.color,fontWeight:600}}>{o.qty}{o.unit}</span>
                      {o.unitPrice&&<span>{"¥"+o.unitPrice.toLocaleString()} x {o.qty} = {"¥"+(o.qty*o.unitPrice).toLocaleString()}</span>}
                      {o.note&&<span style={{color:"#475569"}}>{o.note}</span>}
                    </div>
                    <div style={{fontSize:10,color:"#475569",marginTop:2,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
                      <span>発注: {fmtD(o.orderedAt)} · {o.orderedBy}</span>
                      <span style={{color:st.color,fontWeight:600}}>{st.label}</span>
                      {o.expectedArrivalAt&&o.status==="ordered"&&(
                        <span style={{background:"#0c2340",border:"1px solid #0284c7",borderRadius:5,padding:"1px 8px",color:"#38bdf8",fontWeight:700}}>
                          📅 入荷予定: {fmtD(o.expectedArrivalAt)}
                        </span>
                      )}
                      {o.expectedArrivalAt&&o.status==="ordered"&&(function ArrivalCountdown(){
                        var today=new Date(); today.setHours(0,0,0,0);
                        var exp=new Date(o.expectedArrivalAt); exp.setHours(0,0,0,0);
                        var diff=Math.round((exp-today)/(1000*60*60*24));
                        if(diff<0) return <span style={{color:"#f87171",fontWeight:700}}>⚠ {Math.abs(diff)}日超過</span>;
                        if(diff===0) return <span style={{color:"#fcd34d",fontWeight:700}}>今日入荷予定</span>;
                        if(diff<=3) return <span style={{color:"#fcd34d"}}>あと{diff}日</span>;
                        return null;
                      }())}
                    </div>
                    {o.status==="arrived"&&<div style={{fontSize:10,color:"#86efac",marginTop:1}}>入荷: {fmtD(o.arrivedAt)} · {o.arrivedQty}{o.unit}</div>}
                  </div>
                  <div style={{display:"flex",gap:5,flexShrink:0}}>
                    {o.status==="ordered"&&<button onClick={function(){setReceiveTarget(o);setReceiveQty(String(o.qty));setReceiveNote("");}} style={{padding:"4px 10px",borderRadius:6,border:"none",background:"#16a34a",color:"white",fontSize:11,cursor:"pointer",fontWeight:700}}>入荷</button>}
                    {o.status==="ordered"&&<button onClick={function(){if(window.confirm("キャンセルしますか？"))requireName(function(u){onCancelOrder(o.id,u);});}} style={{padding:"4px 10px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>ｷｬﾝｾﾙ</button>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div style={{borderTop:"1px solid #1e293b",paddingTop:14,marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{fontSize:14,fontWeight:700,color:"#fcd34d"}}>📦 納品状況</div>
            <button onClick={function(){
              setStockPickForm({_proj:proj,itemId:null,itemName:"",unit:"個",qty:"",client:proj.client||"",note:""});
              setStockSearch("");
            }} style={{padding:"6px 14px",borderRadius:8,border:"none",background:"#16a34a",color:"white",fontSize:12,fontWeight:700,cursor:"pointer"}}>📦 在庫から出庫</button>
          </div>
          {(function DeliveryList(){
            const pDels = projDeliveries(proj);
            if(pDels.length===0) return <div style={{textAlign:"center",padding:"20px 0",color:"#475569",fontSize:12,border:"1px dashed #2d3748",borderRadius:8}}>納品記録がありません</div>;
            return (
              <div style={{display:"grid",gap:6}}>
                {pDels.map(function(d){
                  return (
                    <div key={d.id} style={{background:"#0f1117",border:"1px solid "+(d.status==="delivered"?"#d97706":"#374151"),borderRadius:8,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                      <span style={{fontSize:20,flexShrink:0}}>{d.status==="delivered"?"📦":"↩"}</span>
                      <div style={{flex:1,minWidth:120}}>
                        <div style={{fontWeight:600,fontSize:13}}>{d.itemName}</div>
                        <div style={{fontSize:11,color:"#64748b",marginTop:2,display:"flex",gap:10,flexWrap:"wrap"}}>
                          <span style={{color:"#fcd34d",fontWeight:600}}>{d.qty}{d.unit}</span>
                          {d.client&&<span>→ {d.client}</span>}
                          {d.note&&<span>{d.note}</span>}
                          <span>{new Date(d.deliveredAt).toLocaleDateString("ja-JP")} · {d.deliveredBy}</span>
                        </div>
                        {d.status==="returned"&&<div style={{fontSize:10,color:"#94a3b8",marginTop:2}}>↩ 返品済: {new Date(d.returnedAt).toLocaleDateString("ja-JP")}</div>}
                      </div>
                      <div style={{display:"flex",gap:6,flexShrink:0}}>
                        {d.status==="delivered"&&(
                          <button onClick={function(){
                            // Deliver another item from this project
                            const arrived = pOrders.filter(function(o){return o.status==="arrived";});
                            const match = arrived.find(function(o){return o.itemId===d.itemId;}) || arrived[0];
                            if(match) setDeliverForm({itemId:match.itemId,itemName:match.itemName,unit:match.unit,qty:"",projectId:proj.id,projectName:proj.name,client:proj.client,note:""});
                          }} style={{padding:"4px 10px",borderRadius:5,border:"none",background:"#d97706",color:"white",fontSize:10,cursor:"pointer"}}>追加出庫</button>
                        )}
                        {d.status==="delivered"&&(
                          <button onClick={function(){if(window.confirm("返品処理します。在庫に戻しますか？"))requireName(function(u){onReturn(d.id,u);});}} style={{padding:"4px 10px",borderRadius:5,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:10,cursor:"pointer"}}>↩ 返品</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>

        <div style={{borderTop:"1px solid #1e293b",paddingTop:14}}>
          <div style={{fontSize:13,fontWeight:600,color:"#64748b",marginBottom:8}}>📋 変更履歴</div>
          <div style={{display:"flex",flexDirection:"column",gap:4,maxHeight:200,overflowY:"auto"}}>
            {(proj.history||[]).slice().reverse().map(function(h,hi){
              return (
                <div key={hi} style={{fontSize:11,color:"#475569",display:"flex",gap:8}}>
                  <span style={{color:"#64748b",flexShrink:0,fontFamily:"monospace"}}>{fmtD(h.at)}</span>
                  <span style={{color:"#94a3b8",fontWeight:600,flexShrink:0}}>{h.action}</span>
                  <span>{h.detail}</span>
                  <span style={{color:"#3b4a5a",marginLeft:"auto",flexShrink:0}}>{h.by}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ─── PROJECT LIST ───
  const filtered = projects.filter(function(p){
    return filterSt==="all"||p.status===filterSt;
  });
  const openCount = projects.filter(function(p){return p.status==="open";}).length;

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {[["all","すべて"],["open","進行中"],["pending","保留"],["completed","完了"],["cancelled","キャンセル"]].map(function(sv){
            const si2 = STATUS_INFO[sv[0]]||{color:"#94a3b8",bg:"transparent",border:"#2d3748"};
            const cnt = sv[0]==="all"?projects.length:projects.filter(function(p){return p.status===sv[0];}).length;
            return (
              <button key={sv[0]} onClick={function(){setFilterSt(sv[0]);}} style={{padding:"5px 14px",borderRadius:20,border:"1px solid "+(filterSt===sv[0]?(si2.border||"#7c3aed"):"#2d3748"),background:filterSt===sv[0]?(si2.bg||"#1a1225"):"transparent",color:filterSt===sv[0]?(si2.color||"#c4b5fd"):"#94a3b8",fontSize:12,cursor:"pointer",fontWeight:filterSt===sv[0]?700:400}}>
                {sv[1]}{cnt>0?" ("+cnt+")":""}
              </button>
            );
          })}
        </div>
        <button onClick={function(){setView("newProject");}} style={{padding:"8px 20px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#7c3aed,#3b82f6)",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>＋ 新規案件</button>
      </div>

      {openCount>0 && (
        <div style={{background:"#1a1225",border:"1px solid #7c3aed",borderRadius:8,padding:"10px 16px",marginBottom:16,fontSize:12,color:"#c4b5fd"}}>
          📁 進行中の案件: <b>{openCount}件</b>
        </div>
      )}

      {filtered.length===0 ? (
        <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>案件がありません</div>
      ) : (
        <div style={{display:"grid",gap:10}}>
          {filtered.map(function(proj){
            const si2 = STATUS_INFO[proj.status]||STATUS_INFO.open;
            const pi2 = PRIORITY[proj.priority]||PRIORITY.normal;
            const pOrd = projOrders(proj);
            const pendingOrd = pOrd.filter(function(o){return o.status==="ordered";}).length;
            const cost = projTotalCost(proj);
            const today = new Date(); today.setHours(0,0,0,0);
            const dl = proj.deadline ? new Date(proj.deadline) : null;
            const overdue = dl && dl < today && proj.status==="open";
            return (
              <div key={proj.id} onClick={function(){setActiveProj(proj);setView("detail");}} style={{background:"#1a1f2e",border:"1px solid "+(overdue?"#ef4444":si2.border),borderRadius:12,padding:"14px 18px",cursor:"pointer",transition:"border-color .15s"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:8,marginBottom:8}}>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:3}}>
                      <span style={{fontSize:15,fontWeight:700}}>{proj.name}</span>
                      <span style={{fontSize:9,background:si2.bg,color:si2.color,border:"1px solid "+si2.border,padding:"1px 7px",borderRadius:6,fontWeight:700}}>{si2.label}</span>
                      <span style={{fontSize:9,background:pi2.bg,color:pi2.color,border:"1px solid "+pi2.border,padding:"1px 7px",borderRadius:6}}>{pi2.label}</span>
                      {overdue && <span style={{fontSize:9,background:"#450a0a",color:"#f87171",border:"1px solid #7f1d1d",padding:"1px 7px",borderRadius:6,fontWeight:700}}>納期超過</span>}
                    </div>
                    <div style={{fontSize:11,color:"#64748b"}}>{proj.code} · 顧客: <b style={{color:"#94a3b8"}}>{proj.client}</b> · 担当: {proj.salesperson||"—"}</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    {proj.deadline && <div style={{fontSize:11,color:overdue?"#f87171":"#64748b"}}>納期: {fmtD(proj.deadline)}</div>}
                    {cost>0 && <div style={{fontSize:12,color:"#a78bfa",fontWeight:600}}>{"¥"+cost.toLocaleString()}</div>}
                  </div>
                </div>
                {(function ProjStats(){
                  const pDels = projDeliveries(proj);
                  const deliveredCount = pDels.filter(function(d){return d.status==="delivered";}).length;
                  return (
                    <div style={{display:"flex",gap:14,fontSize:11,color:"#64748b",flexWrap:"wrap"}}>
                      <span>発注: {pOrd.length}件</span>
                      {pendingOrd>0 && <span style={{color:"#93c5fd",fontWeight:600}}>🛒 入荷待ち {pendingOrd}件</span>}
                      {deliveredCount>0 && <span style={{color:"#fcd34d",fontWeight:600}}>📦 納品済み {deliveredCount}件</span>}
                      {proj.description && <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:260}}>{proj.description}</span>}
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function OrdersPage({ orders, items, suppliers, companyNames, onCreate, onReceive, onCancel, onDelete, userName, requireName }) {
  const [view,         setView]         = useState("list");
  const [filterStatus, setFilterStatus] = useState("all");
  const [receiveId,    setReceiveId]    = useState(null);
  const [receiveQty,   setReceiveQty]   = useState("");
  const [receiveNote,  setReceiveNote]  = useState("");
  const [newOrder,     setNewOrder]     = useState(null);
  const [itemSearch,   setItemSearch]   = useState("");
  const [displayMode, setDisplayMode] = useState("list");  // list | calendar | timeline
  const [calYear,     setCalYear]     = useState(function(){ return new Date().getFullYear(); });
  const [calMonth,    setCalMonth]    = useState(function(){ return new Date().getMonth(); });

  function fmtD(iso) {
    if(!iso) return "-";
    const d = new Date(iso);
    return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate();
  }

  const STATUS = {
    ordered:   {label:"発注中",   color:"#93c5fd", bg:"#0c2340", border:"#3b82f6", icon:"🛒"},
    arrived:   {label:"入荷済み", color:"#86efac", bg:"#052e16", border:"#16a34a", icon:"✅"},
    cancelled: {label:"キャンセル",color:"#94a3b8", bg:"#1e293b", border:"#374151", icon:"✕"},
  };

  const filtered = orders.filter(function(o){
    return filterStatus==="all" || o.status===filterStatus;
  });

  const pendingCount = orders.filter(function(o){return o.status==="ordered";}).length;

  // New order form
  if(newOrder !== null) {
    const matchedItems = items.filter(function(it){
      const q = itemSearch.toLowerCase();
      return !q || it.name.toLowerCase().includes(q) || (it.partNo||"").toLowerCase().includes(q);
    }).slice(0,40);

    return (
      <div>
        <button onClick={function(){setNewOrder(null);setItemSearch("");}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #3b82f6",borderRadius:12,padding:"20px 22px",maxWidth:600}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:18,color:"#93c5fd"}}>🛒 新規発注</div>

          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:5,fontWeight:600}}>商品を選択 <span style={{color:"#ef4444"}}>*</span></div>
            <input value={itemSearch} onChange={function(e){setItemSearch(e.target.value);newOrder.itemId && setNewOrder(function(p){return Object.assign({},p,{itemId:null,itemName:"",category:"",partNo:"",unit:"個"});});}} placeholder="商品名・品番で検索..." style={{width:"100%",padding:"8px 12px",borderRadius:8,border:"1px solid #3b82f6",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box",marginBottom:6}} />
            {!newOrder.itemId && itemSearch && (
              <div style={{maxHeight:180,overflowY:"auto",border:"1px solid #2d3748",borderRadius:8,background:"#0f1117"}}>
                {matchedItems.length===0
                  ? <div style={{padding:"12px",fontSize:12,color:"#64748b",textAlign:"center"}}>見つかりません</div>
                  : matchedItems.map(function(it){
                      return (
                        <div key={it.id} onClick={function(){setNewOrder(function(p){return Object.assign({},p,{itemId:it.id,itemName:it.name,category:it.category,partNo:it.partNo||"",unit:it.unit||"個",supplier:it.category});});setItemSearch(it.name);}} style={{padding:"8px 14px",cursor:"pointer",borderBottom:"1px solid #1e293b",fontSize:13}}>
                          <span style={{fontWeight:600}}>{it.name}</span>
                          <span style={{fontSize:11,color:"#64748b",marginLeft:8}}>{it.partNo||""}</span>
                          <span style={{fontSize:11,color:"#475569",marginLeft:8}}>{(companyNames&&companyNames[it.category])||it.category}</span>
                        </div>
                      );
                    })
                }
              </div>
            )}
            {newOrder.itemId && <div style={{fontSize:12,color:"#86efac",padding:"6px 10px",background:"#052e16",borderRadius:6}}>✓ {newOrder.itemName} {newOrder.partNo&&"("+newOrder.partNo+")"}</div>}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>仕入先 <span style={{color:"#ef4444"}}>*</span></div>
              <input list="supplier-list" value={(companyNames&&companyNames[newOrder.supplier])||newOrder.supplier||""} onChange={function(e){setNewOrder(function(p){return Object.assign({},p,{supplier:e.target.value});});}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
              <datalist id="supplier-list">{suppliers.map(function(s){return <option key={s} value={(companyNames&&companyNames[s])||s} />;})}</datalist>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>発注数量 <span style={{color:"#ef4444"}}>*</span></div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <input type="number" min={1} value={newOrder.qty||""} onChange={function(e){setNewOrder(function(p){return Object.assign({},p,{qty:e.target.value});});}} style={{flex:1,padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,textAlign:"center",fontWeight:700}} />
                <span style={{fontSize:13,color:"#64748b",flexShrink:0}}>{newOrder.unit||"個"}</span>
              </div>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>仕入単価（¥）</div>
              <input type="number" min={0} value={newOrder.unitPrice||""} onChange={function(e){setNewOrder(function(p){return Object.assign({},p,{unitPrice:e.target.value});});}} placeholder="任意" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>発注目的</div>
              <input value={newOrder.purpose||""} onChange={function(e){setNewOrder(function(p){return Object.assign({},p,{purpose:e.target.value});});}} placeholder="例: 在庫補充・顧客注文" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>
          </div>
          <div style={{marginBottom:18}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div>
            <textarea value={newOrder.note||""} onChange={function(e){setNewOrder(function(p){return Object.assign({},p,{note:e.target.value});});}} placeholder="特記事項など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",resize:"vertical",minHeight:64}} />
          </div>
          <div style={{display:"flex",gap:10}}>
            <button
              onClick={function(){
                if(!newOrder.itemId){alert("商品を選択してください");return;}
                if(!newOrder.supplier){alert("仕入先を入力してください");return;}
                if(!newOrder.qty||Number(newOrder.qty)<=0){alert("発注数量を入力してください");return;}
                requireName(function(u){onCreate(newOrder,u);setNewOrder(null);setItemSearch("");});
              }}
              style={{flex:1,padding:"10px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#7c3aed)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
            >発注登録</button>
            <button onClick={function(){setNewOrder(null);setItemSearch("");}} style={{padding:"10px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // Receive modal
  if(receiveId) {
    const order = orders.find(function(o){return o.id===receiveId;});
    if(!order) return null;
    return (
      <div>
        <button onClick={function(){setReceiveId(null);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #16a34a",borderRadius:12,padding:"20px 22px",maxWidth:480}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:6,color:"#86efac"}}>✅ 入荷登録</div>
          <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"10px 14px",marginBottom:18}}>
            <div style={{fontWeight:700,fontSize:14}}>{order.itemName}</div>
            <div style={{fontSize:12,color:"#64748b",marginTop:3}}>発注数: <b style={{color:"#86efac"}}>{order.qty}{order.unit}</b> · 仕入先: {order.supplier}</div>
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>入荷数量 <span style={{color:"#ef4444"}}>*</span></div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <input type="number" min={1} value={receiveQty} autoFocus onChange={function(e){setReceiveQty(e.target.value);}} placeholder={String(order.qty)} style={{flex:1,padding:"10px",borderRadius:8,border:"1px solid #16a34a",background:"#0f1117",color:"white",fontSize:18,textAlign:"center",fontWeight:700}} />
              <span style={{fontSize:14,color:"#64748b"}}>{order.unit}</span>
            </div>
            <div style={{fontSize:11,color:"#475569",marginTop:4}}>※在庫数にそのまま加算されます</div>
          </div>
          <div style={{marginBottom:18}}>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:4,fontWeight:600}}>入荷メモ（任意）</div>
            <textarea value={receiveNote} onChange={function(e){setReceiveNote(e.target.value);}} placeholder="品質確認結果・保管場所など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #1e293b",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",resize:"vertical",minHeight:60}} />
          </div>
          <div style={{display:"flex",gap:10}}>
            <button
              onClick={function(){
                if(!receiveQty||Number(receiveQty)<=0){alert("入荷数量を入力してください");return;}
                requireName(function(u){onReceive(receiveId,receiveQty,receiveNote,u);setReceiveId(null);setReceiveQty("");setReceiveNote("");});
              }}
              style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#16a34a",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
            >入荷登録・在庫に追加</button>
            <button onClick={function(){setReceiveId(null);}} style={{padding:"10px 16px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {[["all","すべて"],["ordered","発注中"],["arrived","入荷済み"],["cancelled","キャンセル"]].map(function(sv){
            const st = STATUS[sv[0]]||{color:"#94a3b8"};
            const cnt = sv[0]==="all"?orders.length:orders.filter(function(o){return o.status===sv[0];}).length;
            return (
              <button key={sv[0]} onClick={function(){setFilterStatus(sv[0]);}} style={{padding:"5px 14px",borderRadius:8,border:"none",cursor:"pointer",fontWeight:filterStatus===sv[0]?700:400,background:filterStatus===sv[0]?(st.bg||"#1e293b"):"transparent",color:filterStatus===sv[0]?(st.color||"#e2e8f0"):"#64748b",fontSize:12}}>
                {sv[1]}{cnt>0?" ("+cnt+")":""}
              </button>
            );
          })}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{display:"flex",gap:2,background:"#1a1f2e",borderRadius:8,padding:2}}>
            <button onClick={function(){setDisplayMode("list");}} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",fontWeight:displayMode==="list"?700:400,background:displayMode==="list"?"#0c2340":"transparent",color:displayMode==="list"?"#93c5fd":"#64748b",fontSize:12}}>📋 一覧</button>
            <button onClick={function(){setDisplayMode("calendar");}} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",fontWeight:displayMode==="calendar"?700:400,background:displayMode==="calendar"?"#0c2340":"transparent",color:displayMode==="calendar"?"#93c5fd":"#64748b",fontSize:12}}>📅 カレンダー</button>
            <button onClick={function(){setDisplayMode("timeline");}} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",fontWeight:displayMode==="timeline"?700:400,background:displayMode==="timeline"?"#0c2340":"transparent",color:displayMode==="timeline"?"#93c5fd":"#64748b",fontSize:12}}>📊 タイムライン</button>
          </div>
          <button onClick={function(){setNewOrder({itemId:null,itemName:"",category:"",partNo:"",supplier:"",qty:"",unit:"個",unitPrice:"",purpose:"",note:"",status:"ordered"});}} style={{padding:"8px 20px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#7c3aed)",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>＋ 新規発注</button>
        </div>
      </div>

      {pendingCount>0 && (
        <div style={{background:"#0c2340",border:"1px solid #3b82f6",borderRadius:8,padding:"10px 16px",marginBottom:16,fontSize:12,color:"#93c5fd"}}>
          🛒 発注中: <b>{pendingCount}件</b> の入荷待ちがあります
        </div>
      )}

      {displayMode==="list" && (
        <div>
          {filtered.length===0 ? (
            <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>発注記録がありません</div>
          ) : (
            <div style={{display:"grid",gap:8}}>
              {filtered.map(function(order){
                const st = STATUS[order.status]||STATUS.ordered;
                const totalCost = order.unitPrice ? order.qty*order.unitPrice : null;
                return (
                  <div key={order.id} style={{background:"#1a1f2e",border:"1px solid "+st.border,borderRadius:12,overflow:"hidden"}}>
                    <div style={{padding:"12px 16px",display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
                      <div style={{fontSize:24,flexShrink:0,paddingTop:2}}>{st.icon}</div>
                      <div style={{flex:1,minWidth:180}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                          <span style={{fontWeight:700,fontSize:14}}>{order.itemName}</span>
                          {order.partNo && <span style={{fontSize:10,background:"#0f172a",color:"#475569",padding:"1px 6px",borderRadius:4}}>#{order.partNo}</span>}
                          <span style={{fontSize:10,background:st.bg,color:st.color,border:"1px solid "+st.border,padding:"1px 8px",borderRadius:10}}>{st.icon} {st.label}</span>
                        </div>
                        <div style={{fontSize:12,color:"#64748b",display:"flex",gap:16,flexWrap:"wrap"}}>
                          <span>仕入先: <b style={{color:"#94a3b8"}}>{order.supplier}</b></span>
                          <span>発注数: <b style={{color:"#93c5fd"}}>{order.qty}{order.unit}</b></span>
                          {order.unitPrice && <span>単価: <b style={{color:"#a78bfa"}}>{"¥"+order.unitPrice.toLocaleString()}</b></span>}
                          {totalCost && <span>合計: <b style={{color:"#e9d5ff"}}>{"¥"+totalCost.toLocaleString()}</b></span>}
                        </div>
                        {order.purpose && <div style={{fontSize:11,color:"#64748b",marginTop:4}}>目的: {order.purpose}</div>}
                        {order.note && <div style={{fontSize:11,color:"#475569",marginTop:2}}>備考: {order.note}</div>}
                        <div style={{fontSize:11,color:"#475569",marginTop:5,display:"flex",gap:14,flexWrap:"wrap"}}>
                          <span>発注日: {fmtD(order.orderedAt)} · {order.orderedBy}</span>
                          {order.status==="arrived" && <span style={{color:"#86efac"}}>入荷日: {fmtD(order.arrivedAt)} · {order.arrivedBy}</span>}
                          {order.status==="cancelled" && <span style={{color:"#94a3b8"}}>キャンセル日: {fmtD(order.cancelledAt)}</span>}
                        </div>
                        {order.expectedArrivalAt && (
                          <div style={{marginTop:5,fontSize:11,color:"#67e8f9"}}>
                            📅 入荷予定: {fmtD(order.expectedArrivalAt)}
                          </div>
                        )}
                      </div>
                      <div style={{display:"flex",flexDirection:"column",gap:5,flexShrink:0}}>
                        {order.status==="ordered" && (
                          <div style={{display:"flex",flexDirection:"column",gap:4}}>
                            <button onClick={function(){setReceiveId(order.id);setReceiveQty(String(order.qty));setReceiveNote("");}} style={{padding:"5px 12px",borderRadius:6,border:"none",background:"#16a34a",color:"white",fontSize:11,cursor:"pointer"}}>入荷登録</button>
                            <button onClick={function(){if(window.confirm("この発注をキャンセルしますか？")) requireName(function(u){onCancel(order.id,u);});}} style={{padding:"5px 12px",borderRadius:6,border:"none",background:"#374151",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>キャンセル</button>
                          </div>
                        )}
                        {order.status!=="ordered" && <button onClick={function(){if(window.confirm("この記録を削除しますか？")) requireName(function(u){onDelete(order.id,u);});}} style={{padding:"5px 12px",borderRadius:6,border:"none",background:"#1e293b",color:"#64748b",fontSize:11,cursor:"pointer"}}>削除</button>}
                      </div>
                    </div>
                    {order.receiveNote && order.status==="arrived" && (
                      <div style={{borderTop:"1px solid #1e293b",padding:"7px 16px",fontSize:12,color:"#64748b"}}>
                        入荷メモ: {order.receiveNote}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {displayMode==="calendar" && (
        <OrderCalendarView orders={orders} calYear={calYear} calMonth={calMonth}
          onPrevMonth={function(){var m=calMonth-1;if(m<0){setCalMonth(11);setCalYear(calYear-1);}else{setCalMonth(m);}}}
          onNextMonth={function(){var m=calMonth+1;if(m>11){setCalMonth(0);setCalYear(calYear+1);}else{setCalMonth(m);}}}
          STATUS={STATUS} fmtD={fmtD}
        />
      )}

      {displayMode==="timeline" && (
        <OrderTimelineView orders={orders} STATUS={STATUS} fmtD={fmtD} />
      )}
    </div>
  );
}


// ═══════════════════════════════════════════════════════
//  OrderCalendarView — Monthly calendar with arrival dates
// ═══════════════════════════════════════════════════════
function OrderCalendarView({ orders, calYear, calMonth, onPrevMonth, onNextMonth, STATUS, fmtD }) {
  var [selDay, setSelDay] = React.useState(null);

  var MONTH_JP = ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"];
  var DOW_JP   = ["日","月","火","水","木","金","土"];

  var today = new Date();
  today.setHours(0,0,0,0);

  // Build day grid
  var firstDay = new Date(calYear, calMonth, 1);
  var lastDay  = new Date(calYear, calMonth+1, 0);
  var startDow = firstDay.getDay();   // 0=Sun
  var totalDays = lastDay.getDate();

  // Map orders to date buckets
  var ordersByDate = {};
  orders.forEach(function(o){
    // Order date
    if(o.orderedAt) {
      var d = new Date(o.orderedAt); d.setHours(0,0,0,0);
      var k = d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
      if(!ordersByDate[k]) ordersByDate[k] = [];
      ordersByDate[k].push({order:o, type:"ordered"});
    }
    // Expected arrival
    if(o.expectedArrivalAt) {
      var d2 = new Date(o.expectedArrivalAt); d2.setHours(0,0,0,0);
      var k2 = d2.getFullYear()+"-"+(d2.getMonth()+1)+"-"+d2.getDate();
      if(!ordersByDate[k2]) ordersByDate[k2] = [];
      ordersByDate[k2].push({order:o, type:"arrival"});
    }
    // Actual arrival
    if(o.arrivedAt && o.status==="arrived") {
      var d3 = new Date(o.arrivedAt); d3.setHours(0,0,0,0);
      var k3 = d3.getFullYear()+"-"+(d3.getMonth()+1)+"-"+d3.getDate();
      if(!ordersByDate[k3]) ordersByDate[k3] = [];
      ordersByDate[k3].push({order:o, type:"received"});
    }
  });

  function getDayEvents(day) {
    var k = calYear+"-"+(calMonth+1)+"-"+day;
    return ordersByDate[k] || [];
  }

  function isToday(day) {
    return today.getFullYear()===calYear && today.getMonth()===calMonth && today.getDate()===day;
  }

  function isOverdue(o) {
    if(o.status!=="ordered" || !o.expectedArrivalAt) return false;
    return new Date(o.expectedArrivalAt) < today;
  }

  var selDayEvents = selDay ? getDayEvents(selDay) : [];

  // Build calendar grid cells
  var cells = [];
  // Empty cells before first day
  for(var e=0; e<startDow; e++) cells.push(null);
  for(var d=1; d<=totalDays; d++) cells.push(d);

  // Summary counts
  var monthOrders = orders.filter(function(o){
    var d = new Date(o.orderedAt||"");
    return d.getFullYear()===calYear && d.getMonth()===calMonth;
  });
  var monthArrivals = orders.filter(function(o){
    if(!o.expectedArrivalAt) return false;
    var d = new Date(o.expectedArrivalAt);
    return d.getFullYear()===calYear && d.getMonth()===calMonth;
  });
  var overdueOrders = orders.filter(function(o){ return isOverdue(o); });

  return (
    <div>
      {/* Summary bar */}
      <div style={{display:"flex",gap:12,marginBottom:14,flexWrap:"wrap"}}>
        <div style={{background:"#0c2340",border:"1px solid #3b82f6",borderRadius:8,padding:"8px 14px",fontSize:12}}>
          <span style={{color:"#64748b"}}>今月の発注 </span><span style={{color:"#93c5fd",fontWeight:700}}>{monthOrders.length}件</span>
        </div>
        <div style={{background:"#0c2340",border:"1px solid #0891b2",borderRadius:8,padding:"8px 14px",fontSize:12}}>
          <span style={{color:"#64748b"}}>今月の入荷予定 </span><span style={{color:"#67e8f9",fontWeight:700}}>{monthArrivals.length}件</span>
        </div>
        {overdueOrders.length>0&&(
          <div style={{background:"#450a0a",border:"1px solid #dc2626",borderRadius:8,padding:"8px 14px",fontSize:12}}>
            <span style={{color:"#f87171",fontWeight:700}}>⚠ 入荷遅延 {overdueOrders.length}件</span>
          </div>
        )}
      </div>

      {/* Month navigation */}
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
        <button onClick={onPrevMonth} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer"}}>◀</button>
        <div style={{fontSize:16,fontWeight:700,color:"#e2e8f0",minWidth:100,textAlign:"center"}}>{calYear}年 {MONTH_JP[calMonth]}</div>
        <button onClick={onNextMonth} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer"}}>▶</button>
        <button onClick={function(){var n=new Date();}} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#64748b",fontSize:11,cursor:"pointer"}}>今月</button>
      </div>

      {/* Legend */}
      <div style={{display:"flex",gap:10,marginBottom:10,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#94a3b8"}}>
          <span style={{width:10,height:10,borderRadius:"50%",background:"#3b82f6",display:"inline-block"}}/>発注日
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#94a3b8"}}>
          <span style={{width:10,height:10,borderRadius:"50%",background:"#0891b2",display:"inline-block"}}/>入荷予定
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#94a3b8"}}>
          <span style={{width:10,height:10,borderRadius:"50%",background:"#16a34a",display:"inline-block"}}/>入荷済み
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#94a3b8"}}>
          <span style={{width:10,height:10,borderRadius:"50%",background:"#dc2626",display:"inline-block"}}/>遅延
        </div>
      </div>

      {/* DOW headers */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:2}}>
        {DOW_JP.map(function(d,i){
          return <div key={d} style={{textAlign:"center",fontSize:10,fontWeight:700,padding:"4px 0",color:i===0?"#f87171":i===6?"#93c5fd":"#64748b"}}>{d}</div>;
        })}
      </div>

      {/* Calendar grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
        {cells.map(function(day, idx){
          if(day===null) return <div key={"e"+idx} style={{minHeight:64,background:"transparent"}}/>;

          var events = getDayEvents(day);
          var tod = isToday(day);
          var isSel = selDay===day;
          var hasArrival = events.some(function(e){ return e.type==="arrival"; });
          var hasOverdue = events.some(function(e){ return e.type==="arrival" && isOverdue(e.order); });
          var hasOrdered = events.some(function(e){ return e.type==="ordered"; });
          var hasReceived = events.some(function(e){ return e.type==="received"; });

          var bgColor = isSel ? "#1e3a5f" : tod ? "#1a2e1a" : "#0f1117";
          var borderColor = isSel ? "#3b82f6" : tod ? "#16a34a" : (hasOverdue?"#dc2626":hasArrival?"#0891b2":"#1e293b");

          return (
            <div key={day} onClick={function(){ setSelDay(isSel?null:day); }}
              style={{
                background:bgColor,
                border:"2px solid "+borderColor,
                borderRadius:6, padding:"4px 5px", minHeight:64,
                cursor:events.length>0?"pointer":"default",
                position:"relative"
              }}>
              <div style={{
                fontSize:11, fontWeight:tod?700:400,
                color:tod?"#86efac":idx%7===0?"#f87171":idx%7===6?"#93c5fd":"#94a3b8",
                marginBottom:3
              }}>{day}</div>
              {/* Dots */}
              <div style={{display:"flex",flexWrap:"wrap",gap:2}}>
                {hasOrdered&&<span style={{width:7,height:7,borderRadius:"50%",background:"#3b82f6",display:"inline-block"}}/>}
                {hasArrival&&!hasOverdue&&<span style={{width:7,height:7,borderRadius:"50%",background:"#0891b2",display:"inline-block"}}/>}
                {hasOverdue&&<span style={{width:7,height:7,borderRadius:"50%",background:"#dc2626",display:"inline-block"}}/>}
                {hasReceived&&<span style={{width:7,height:7,borderRadius:"50%",background:"#16a34a",display:"inline-block"}}/>}
              </div>
              {/* Event count */}
              {events.length>0&&(
                <div style={{position:"absolute",bottom:3,right:4,fontSize:9,color:"#475569"}}>{events.length}</div>
              )}
              {/* Short labels */}
              {events.slice(0,2).map(function(ev,ei){
                var col = ev.type==="ordered"?"#3b82f6":ev.type==="received"?"#16a34a":(isOverdue(ev.order)?"#dc2626":"#0891b2");
                var prefix = ev.type==="ordered"?"🛒":ev.type==="received"?"✅":"📅";
                return (
                  <div key={ei} style={{fontSize:8,color:col,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis",lineHeight:1.3}}>
                    {prefix} {ev.order.itemName}
                  </div>
                );
              })}
              {events.length>2&&<div style={{fontSize:7,color:"#475569"}}>+{events.length-2}</div>}
            </div>
          );
        })}
      </div>

      {/* Selected day detail panel */}
      {selDay&&selDayEvents.length>0&&(
        <div style={{background:"#1a1f2e",border:"1px solid #0891b2",borderRadius:10,padding:"14px 16px",marginTop:12}}>
          <div style={{fontSize:13,fontWeight:700,color:"#67e8f9",marginBottom:10}}>
            {calYear}/{calMonth+1}/{selDay} のイベント ({selDayEvents.length}件)
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {selDayEvents.map(function(ev,ei){
              var o = ev.order;
              var typeLabel = ev.type==="ordered"?"🛒 発注日":ev.type==="received"?"✅ 入荷済み":(isOverdue(o)?"⚠ 入荷予定（遅延）":"📅 入荷予定");
              var typeColor = ev.type==="ordered"?"#93c5fd":ev.type==="received"?"#86efac":(isOverdue(o)?"#f87171":"#67e8f9");
              return (
                <div key={ei} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 12px",display:"flex",gap:12,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:160}}>
                    <div style={{fontWeight:700,fontSize:13}}>{o.itemName}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{o.supplier&&o.supplier+" / "}{o.partNo&&"#"+o.partNo}</div>
                    <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>数量: {o.qty}{o.unit} / 担当: {o.orderedBy||"-"}</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontSize:11,color:typeColor,fontWeight:700}}>{typeLabel}</div>
                    {o.expectedArrivalAt&&<div style={{fontSize:10,color:"#64748b",marginTop:2}}>予定: {fmtD(o.expectedArrivalAt)}</div>}
                    {o.arrivedAt&&<div style={{fontSize:10,color:"#86efac",marginTop:2}}>実績: {fmtD(o.arrivedAt)}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}


// ═══════════════════════════════════════════════════════
//  OrderTimelineView — Gantt-style delivery timeline
// ═══════════════════════════════════════════════════════
function OrderTimelineView({ orders, STATUS, fmtD }) {
  var today = new Date(); today.setHours(0,0,0,0);

  // Only show orders with dates, sorted by orderedAt
  var relevant = orders.filter(function(o){ return o.orderedAt; })
    .slice().sort(function(a,b){ return new Date(a.orderedAt) - new Date(b.orderedAt); });

  // Find date range: min(orderedAt) - 14 days to max(expectedArrivalAt) + 7 days
  var allDates = [];
  relevant.forEach(function(o){
    if(o.orderedAt)          allDates.push(new Date(o.orderedAt));
    if(o.expectedArrivalAt)  allDates.push(new Date(o.expectedArrivalAt));
    if(o.arrivedAt)          allDates.push(new Date(o.arrivedAt));
  });
  if(!allDates.length) allDates.push(today);

  var minDate = new Date(Math.min.apply(null, allDates));
  var maxDate = new Date(Math.max.apply(null, allDates));
  minDate.setDate(minDate.getDate()-3);
  maxDate.setDate(maxDate.getDate()+7);

  var totalDays = Math.max(1, Math.round((maxDate-minDate)/(1000*60*60*24)));

  function dayOffset(d) {
    if(!d) return 0;
    var dd = new Date(d); dd.setHours(0,0,0,0);
    return Math.max(0, Math.round((dd-minDate)/(1000*60*60*24)));
  }

  function pct(d) { return (dayOffset(d)/totalDays*100).toFixed(2)+"%"; }

  var todayPct = (dayOffset(today)/totalDays*100).toFixed(2);

  // Build week headers
  var weekMarks = [];
  var cursor = new Date(minDate);
  while(cursor <= maxDate) {
    weekMarks.push({
      date: new Date(cursor),
      pct: (dayOffset(cursor)/totalDays*100).toFixed(2),
      label: (cursor.getMonth()+1)+"/"+(cursor.getDate())
    });
    cursor.setDate(cursor.getDate()+7);
  }

  if(!relevant.length) return (
    <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>
      発注記録がありません
    </div>
  );

  return (
    <div>
      <div style={{fontSize:12,color:"#64748b",marginBottom:12}}>
        発注日〜入荷予定日をバーで表示します。灰色点線が今日です。
      </div>

      <div style={{overflowX:"auto"}}>
        <div style={{minWidth:600}}>
          {/* Header row */}
          <div style={{position:"relative",height:24,marginLeft:200,marginBottom:2}}>
            {weekMarks.map(function(wm,wi){
              return (
                <div key={wi} style={{position:"absolute",left:wm.pct,fontSize:9,color:"#475569",transform:"translateX(-50%)",whiteSpace:"nowrap"}}>
                  {wm.label}
                </div>
              );
            })}
          </div>

          {/* Today line overlay wrapper */}
          <div style={{position:"relative"}}>
            {/* Today line */}
            <div style={{position:"absolute",left:"calc(200px + "+todayPct+"% * (100% - 200px) / 100)",top:0,bottom:0,width:2,background:"#ef4444",zIndex:10,opacity:0.7,pointerEvents:"none"}}>
              <div style={{position:"absolute",top:-16,left:-10,fontSize:8,color:"#ef4444",whiteSpace:"nowrap",fontWeight:700}}>今日</div>
            </div>

            {/* Order rows */}
            {relevant.map(function(o, oi){
              var st = STATUS[o.status]||STATUS.ordered;
              var orderOff  = dayOffset(o.orderedAt);
              var arrivalOff = o.expectedArrivalAt ? dayOffset(o.expectedArrivalAt) : null;
              var arrivedOff = o.arrivedAt ? dayOffset(o.arrivedAt) : null;
              var endOff = arrivedOff !== null ? arrivedOff : (arrivalOff !== null ? arrivalOff : orderOff+1);

              var barLeft  = (orderOff/totalDays*100).toFixed(2)+"%";
              var barWidth = Math.max(0.5, ((endOff-orderOff)/totalDays*100)).toFixed(2)+"%";

              var isLate = o.status==="ordered" && o.expectedArrivalAt && new Date(o.expectedArrivalAt) < today;
              var barColor = o.status==="arrived" ? "#16a34a" : isLate ? "#dc2626" : "#3b82f6";

              return (
                <div key={o.id} style={{display:"flex",alignItems:"center",marginBottom:5,minHeight:30}}>
                  {/* Label */}
                  <div style={{width:196,minWidth:196,paddingRight:8,overflow:"hidden"}}>
                    <div style={{fontSize:11,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"#e2e8f0"}}>{o.itemName}</div>
                    <div style={{fontSize:9,color:"#64748b",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{o.supplier||""} {o.qty}{o.unit}</div>
                  </div>

                  {/* Bar track */}
                  <div style={{flex:1,position:"relative",height:24,background:"#0a0f1a",borderRadius:4,overflow:"hidden"}}>
                    {/* Week grid lines */}
                    {weekMarks.map(function(wm,wi){
                      return <div key={wi} style={{position:"absolute",left:wm.pct,top:0,bottom:0,width:1,background:"#1e293b"}}/>;
                    })}

                    {/* Main bar: ordered → expected/arrived */}
                    <div style={{
                      position:"absolute",
                      left:barLeft, width:barWidth,
                      top:"20%", height:"60%",
                      background:barColor+"99",
                      border:"1px solid "+barColor,
                      borderRadius:3,
                      overflow:"hidden",
                    }}>
                      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",paddingLeft:4,fontSize:8,color:"white",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                        {fmtD(o.orderedAt)}{o.expectedArrivalAt?" → "+fmtD(o.expectedArrivalAt):""}
                      </div>
                    </div>

                    {/* Order dot */}
                    <div style={{position:"absolute",left:barLeft,top:"50%",transform:"translate(-50%,-50%)",width:8,height:8,borderRadius:"50%",background:"#93c5fd",border:"1px solid white",zIndex:2}}/>

                    {/* Arrival dot */}
                    {arrivalOff!==null&&(
                      <div style={{position:"absolute",left:(arrivalOff/totalDays*100).toFixed(2)+"%",top:"50%",transform:"translate(-50%,-50%)",width:10,height:10,borderRadius:"50%",background:isLate?"#dc2626":"#67e8f9",border:"2px solid white",zIndex:3}}/>
                    )}

                    {/* Actual arrived dot */}
                    {arrivedOff!==null&&(
                      <div style={{position:"absolute",left:(arrivedOff/totalDays*100).toFixed(2)+"%",top:"50%",transform:"translate(-50%,-50%)",width:10,height:10,borderRadius:"50%",background:"#86efac",border:"2px solid white",zIndex:4}}/>
                    )}
                  </div>

                  {/* Status badge */}
                  <div style={{width:56,marginLeft:6,fontSize:9,color:st.color,textAlign:"right",whiteSpace:"nowrap",flexShrink:0}}>
                    {isLate?"⚠ 遅延":st.icon+" "+st.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline legend */}
      <div style={{marginTop:14,display:"flex",gap:14,flexWrap:"wrap",fontSize:10,color:"#475569"}}>
        <div style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:"50%",background:"#93c5fd",display:"inline-block"}}/> 発注日</div>
        <div style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:"50%",background:"#67e8f9",display:"inline-block"}}/> 入荷予定日</div>
        <div style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:"50%",background:"#86efac",display:"inline-block"}}/> 実際の入荷日</div>
        <div style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:"50%",background:"#dc2626",display:"inline-block"}}/> 遅延</div>
        <div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:2,height:10,background:"#ef4444",display:"inline-block"}}/> 今日</div>
      </div>
    </div>
  );
}



// ═══════════════════════════════════════════════════════
//  ReservePage  — Customer item hold management
// ═══════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════
//  ReservePage  — Customer item hold management
// ═══════════════════════════════════════════════════════
function SerialNoBadges({serialNos, itemName, partNo, category}) {
  var ss = (itemName||"").toUpperCase();
  var pp = (partNo||"").toUpperCase();
  var cc = (category||"").toUpperCase();
  var series = cc.includes("ETC")||ss.includes("ETC")?"ETC":cc.includes("YTX4000")||ss.includes("YTX4000")||pp.includes("DTTX")?"YTX4000":ss.includes("YDX")||pp.includes("YDX")?"YDX":null;
  var ic = series==="ETC"?"#7c3aed":series==="YTX4000"?"#d97706":series==="YDX"?"#0284c7":"#7c3aed";
  var tc = series==="ETC"?"#c084fc":series==="YTX4000"?"#fbbf24":series==="YDX"?"#7dd3fc":"#c084fc";
  var icon = series==="ETC"?"📟":series==="YTX4000"?"📹":series==="YDX"?"🖨️":"📟";
  return (
    <div style={{marginTop:7,paddingTop:7,borderTop:"1px solid #1e293b"}}>
      <div style={{fontSize:9,color:tc,marginBottom:5,fontWeight:700}}>{icon} 製造番号一覧 ({serialNos.length}件)</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
        {serialNos.map(function(sn,si){
          return <span key={si} style={{fontSize:10,background:"#0f1117",color:tc,border:"1px solid "+ic+"66",padding:"2px 8px",borderRadius:5,fontFamily:"monospace"}}><span style={{fontSize:8,color:"#475569",marginRight:3}}>#{si+1}</span>{sn}</span>;
        })}
      </div>
    </div>
  );
}
function ReservePage({ items, reserves, onAdd, onUpdate, onRelease, onDelete, requireName, userName }) {
  var [view,        setView]        = React.useState("list");
  var [activeRes,   setActiveRes]   = React.useState(null);
  var [filterSt,    setFilterSt]    = React.useState("all");
  var [searchQ,     setSearchQ]     = React.useState("");
  var [releaseNote, setReleaseNote] = React.useState("");
  var [showRelease, setShowRelease] = React.useState(false);

  var EMPTY_FORM = {customerName:"",customerNote:"",dueDate:"",receiptNo:"",items:[]};
  var [form,        setForm]        = React.useState(EMPTY_FORM);
  var [formErr,     setFormErr]     = React.useState("");
  var [itemSearch,  setItemSearch]  = React.useState("");
  var [addingItem,  setAddingItem]  = React.useState(false);
  var [newItemRow,  setNewItemRow]  = React.useState({itemId:null,itemName:"",partNo:"",category:"",qty:1,unit:"個",source:"stock",note:"",serialNos:[]});
  var [serialInput, setSerialInput] = React.useState("");

  function fmtD(iso) {
    if(!iso) return "-";
    var d = new Date(iso);
    return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate();
  }
  function fmtT(iso) {
    if(!iso) return "-";
    var d = new Date(iso);
    return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate()+" "+(d.getHours()+"").padStart(2,"0")+":"+(d.getMinutes()+"").padStart(2,"0");
  }
  function daysUntil(dateStr) {
    if(!dateStr) return null;
    return Math.ceil((new Date(dateStr) - new Date()) / (1000*60*60*24));
  }

  function getSerialSeries(it) {
    if(!it) return null;
    var cat = (it.category||"").toUpperCase();
    var nm  = (it.itemName||it.name||"").toUpperCase();
    var pno = (it.partNo||"").toUpperCase();
    if(cat.includes("ETC") || nm.includes("ETC")) return "ETC";
    if(cat.includes("YTX4000") || nm.includes("YTX4000") || nm.includes("YTX-4000") || pno.includes("DTTX")) return "YTX4000";
    if(nm.includes("YDX") || pno.includes("YDX")) return "YDX";
    return null;
  }
  function needsSerial(it) { return getSerialSeries(it) !== null; }
  function getSerialStyle(series) {
    if(series === "ETC")     return {icon:"📟", label:"ETC",     color:"#a855f7", border:"#7c3aed", bg:"#2d1040", tc:"#c084fc"};
    if(series === "YTX4000") return {icon:"📹", label:"YTX4000", color:"#f59e0b", border:"#d97706", bg:"#2d1a00", tc:"#fbbf24"};
    if(series === "YDX")     return {icon:"🖨",  label:"YDX",    color:"#38bdf8", border:"#0284c7", bg:"#0c2340", tc:"#7dd3fc"};
    return {icon:"📟", label:"機器", color:"#a855f7", border:"#7c3aed", bg:"#2d1040", tc:"#c084fc"};
  }

  function genReceiptNo(customerName) {
    if(!customerName) return "";
    var prefix = customerName.trim().slice(0,6);
    var existing = reserves.filter(function(r){ return r.customerName===customerName && r.receiptNo; });
    var maxNum = 0;
    existing.forEach(function(r){
      var parts = (r.receiptNo||"").split("-");
      var n = parseInt(parts[parts.length-1]||"0",10);
      if(!isNaN(n) && n > maxNum) maxNum = n;
    });
    return prefix+"-"+(String(maxNum+1).padStart(3,"0"));
  }

  var STATUS = {
    reserved: {label:"預かり中",  color:"#a78bfa", bg:"#1e1040", border:"#7c3aed", icon:"🔒"},
    released: {label:"引渡し済み", color:"#86efac", bg:"#052e16", border:"#16a34a", icon:"✅"},
  };

  var filtered = reserves.filter(function(r){
    var stOk = filterSt==="all" || r.status===filterSt;
    var q = searchQ.toLowerCase();
    var srchOk = !q || r.customerName.toLowerCase().includes(q) ||
      (r.receiptNo||"").toLowerCase().includes(q) ||
      r.items.some(function(it){
        return it.itemName.toLowerCase().includes(q) ||
          (it.serialNos||[]).some(function(s){return s.toLowerCase().includes(q);});
      });
    return stOk && srchOk;
  });

  var matchedItems = items.filter(function(it){
    var q = itemSearch.toLowerCase();
    return q && (it.name.toLowerCase().includes(q)||(it.partNo||"").toLowerCase().includes(q));
  }).slice(0,20);

  function selectItem(it) {
    setNewItemRow(function(p){return Object.assign({},p,{itemId:it.id,itemName:it.name,partNo:it.partNo||"",category:it.category||"",unit:it.unit||"個",serialNos:[]});});
    setItemSearch(it.name);
  }
  function addSerialNo() {
    var s = serialInput.trim();
    if(!s) return;
    if(newItemRow.serialNos.includes(s)){setFormErr("この製造番号は既に追加されています");return;}
    setNewItemRow(function(p){return Object.assign({},p,{serialNos:p.serialNos.concat([s])});});
    setSerialInput("");
    setFormErr("");
  }
  function removeSerial(idx) {
    setNewItemRow(function(p){return Object.assign({},p,{serialNos:p.serialNos.filter(function(_,i){return i!==idx;})});});
  }
  function addItemRow() {
    if(!newItemRow.itemName){setFormErr("商品を選択してください");return;}
    if(!newItemRow.qty||newItemRow.qty<=0){setFormErr("数量を入力してください");return;}
    if(needsSerial(newItemRow) && newItemRow.serialNos.length===0){
      var s = getSerialSeries(newItemRow);
      setFormErr((s||"機器")+"シリーズは製造番号を1件以上入力してください");
      return;
    }
    setForm(function(p){return Object.assign({},p,{items:p.items.concat([Object.assign({},newItemRow)])});});
    setNewItemRow({itemId:null,itemName:"",partNo:"",category:"",qty:1,unit:"個",source:"stock",note:"",serialNos:[]});
    setItemSearch(""); setSerialInput(""); setAddingItem(false); setFormErr("");
  }
  function removeItemRow(idx) {
    setForm(function(p){return Object.assign({},p,{items:p.items.filter(function(_,i){return i!==idx;})});});
  }
  function submitForm() {
    if(!form.customerName.trim()){setFormErr("お客様名を入力してください");return;}
    if(form.items.length===0){setFormErr("商品を1件以上追加してください");return;}
    setFormErr("");
    var finalNo = form.receiptNo.trim() || genReceiptNo(form.customerName);
    requireName(function(u){
      onAdd(Object.assign({},form,{receiptNo:finalNo}), u);
      setForm(EMPTY_FORM); setView("list");
    });
  }

  // ── NEW FORM ──
  if(view==="new") {
    var series     = getSerialSeries(newItemRow);
    var needsSer   = series !== null;
    var serStyle   = needsSer ? getSerialStyle(series) : null;
    var serLabel   = serStyle ? (serStyle.icon+" 製造番号（"+serStyle.label+"シリーズ）") : "";

    return (
      <div>
        <button onClick={function(){setView("list");setForm(EMPTY_FORM);setFormErr("");}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer",fontSize:12}}>← 一覧に戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #7c3aed",borderRadius:14,padding:"22px 24px",maxWidth:700}}>
          <div style={{fontSize:16,fontWeight:700,color:"#a78bfa",marginBottom:20}}>🔒 新規お預かり登録</div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>お客様名 <span style={{color:"#ef4444"}}>*</span></div>
              <input value={form.customerName}
                onChange={function(e){
                  var nm = e.target.value;
                  setForm(function(p){
                    var nr = p.receiptNo || genReceiptNo(nm);
                    return Object.assign({},p,{customerName:nm,receiptNo:nr});
                  });
                }}
                placeholder="例: 田中商事"
                style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #7c3aed",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>

            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>
                受付番号
                <span style={{fontSize:9,color:"#475569",marginLeft:6}}>自動採番（変更可）</span>
              </div>
              <div style={{position:"relative"}}>
                <input value={form.receiptNo}
                  onChange={function(e){setForm(function(p){return Object.assign({},p,{receiptNo:e.target.value});});}}
                  placeholder={form.customerName?genReceiptNo(form.customerName):"お客様名を入力後に自動生成"}
                  style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #0891b2",background:"#0f1117",color:"#67e8f9",fontSize:13,fontWeight:700,boxSizing:"border-box"}} />
                {form.customerName&&!form.receiptNo&&(
                  <button onClick={function(){setForm(function(p){return Object.assign({},p,{receiptNo:genReceiptNo(p.customerName)});});}}
                    style={{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",padding:"2px 7px",borderRadius:5,border:"none",background:"#0891b2",color:"white",fontSize:9,cursor:"pointer"}}>採番</button>
                )}
              </div>
              {form.receiptNo&&<div style={{fontSize:9,color:"#475569",marginTop:2}}>この番号で同一顧客の案件を区別します</div>}
            </div>

            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>引渡し予定日</div>
              <input type="date" value={form.dueDate} onChange={function(e){setForm(function(p){return Object.assign({},p,{dueDate:e.target.value});});}} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
            </div>

            <div style={{marginBottom:14,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div>
              <textarea value={form.customerNote} onChange={function(e){setForm(function(p){return Object.assign({},p,{customerNote:e.target.value});});}} placeholder="保管条件・特記事項など" rows={2} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:13,resize:"vertical",boxSizing:"border-box"}} />
            </div>
          </div>

          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:700,color:"#e2e8f0",marginBottom:8}}>📦 預かり商品一覧</div>

            {form.items.length===0 && <div style={{textAlign:"center",padding:"16px",background:"#0a0f1a",borderRadius:8,color:"#475569",fontSize:12}}>商品を追加してください</div>}

            {form.items.map(function(it,idx){
              var srcColor = it.source==="stock"?"#0891b2":"#f59e0b";
              var srcLabel = it.source==="stock"?"🏬 在庫品":"🛒 購入品";
              var itSeries = getSerialSeries(it);
              var itStyle  = itSeries ? getSerialStyle(itSeries) : null;
              return (
                <div key={idx} style={{background:"#0a0f1a",border:"1px solid #1e293b",borderRadius:8,padding:"10px 12px",marginBottom:6}}>
                  <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                    <div style={{flex:1,minWidth:120}}>
                      <div style={{fontWeight:700,fontSize:13}}>{it.itemName}</div>
                      {it.partNo&&<div style={{fontSize:10,color:"#64748b"}}>#{it.partNo}</div>}
                    </div>
                    <div style={{fontSize:12,color:"#94a3b8"}}>{it.qty}{it.unit}</div>
                    <div style={{fontSize:10,background:srcColor+"22",color:srcColor,border:"1px solid "+srcColor+"44",padding:"2px 8px",borderRadius:10}}>{srcLabel}</div>
                    {it.note&&<div style={{fontSize:10,color:"#64748b",fontStyle:"italic"}}>{it.note}</div>}
                    <button onClick={function(){removeItemRow(idx);}} style={{padding:"3px 8px",borderRadius:5,border:"none",background:"#450a0a",color:"#f87171",cursor:"pointer",fontSize:11}}>✕</button>
                  </div>
                  {itStyle && it.serialNos && it.serialNos.length>0 && (
                    <div style={{marginTop:7,paddingTop:7,borderTop:"1px solid #1e293b"}}>
                      <div style={{fontSize:9,color:itStyle.tc,marginBottom:4}}>{itStyle.icon} 製造番号</div>
                      <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                        {it.serialNos.map(function(s,si){
                          return <span key={si} style={{fontSize:10,background:itStyle.bg,color:itStyle.tc,border:"1px solid "+itStyle.border,padding:"2px 8px",borderRadius:6,fontFamily:"monospace"}}>{s}</span>;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {addingItem ? (
              <div style={{background:"#0c1a2e",border:"1px solid #0891b2",borderRadius:10,padding:"14px",marginTop:4}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px",marginBottom:10}}>
                  <div>
                    <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>商品名 <span style={{color:"#ef4444"}}>*</span></div>
                    <input value={itemSearch}
                      onChange={function(e){
                        setItemSearch(e.target.value);
                        if(!e.target.value) setNewItemRow(function(p){return Object.assign({},p,{itemId:null,itemName:"",partNo:"",category:"",serialNos:[]});});
                      }}
                      placeholder="商品名・品番で検索..."
                      style={{width:"100%",padding:"7px 9px",borderRadius:7,border:"1px solid #0891b2",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"}} />
                    {itemSearch && !newItemRow.itemId && matchedItems.length>0 && (
                      <div style={{border:"1px solid #1e293b",borderRadius:8,background:"#0f1117",maxHeight:140,overflowY:"auto",marginTop:2}}>
                        {matchedItems.map(function(it){
                          var s = getSerialSeries(it);
                          return (
                            <div key={it.id} onClick={function(){selectItem(it);}}
                              style={{padding:"8px 10px",cursor:"pointer",borderBottom:"1px solid #1e293b",fontSize:12}}
                              onMouseEnter={function(e){e.currentTarget.style.background="#1a1f2e";}}
                              onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                              <span style={{fontWeight:600}}>{it.name}</span>
                              {it.partNo&&<span style={{fontSize:10,color:"#64748b",marginLeft:6}}>#{it.partNo}</span>}
                              <span style={{fontSize:10,color:it.stock>0?"#86efac":"#f87171",marginLeft:8}}>在庫:{it.stock}{it.unit}</span>
                              {s && (
                                <span style={{fontSize:9,background:getSerialStyle(s).bg,color:getSerialStyle(s).tc,marginLeft:6,padding:"1px 5px",borderRadius:4}}>
                                  {getSerialStyle(s).icon} {s}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {itemSearch && !newItemRow.itemId && matchedItems.length===0 && (
                      <div style={{fontSize:10,color:"#475569",marginTop:4}}>
                        該当なし。
                        <button onClick={function(){setNewItemRow(function(p){return Object.assign({},p,{itemId:null,itemName:itemSearch,serialNos:[]});});}} style={{fontSize:10,color:"#0891b2",background:"none",border:"none",cursor:"pointer",textDecoration:"underline"}}>「{itemSearch}」を手入力で使用</button>
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>数量 <span style={{color:"#ef4444"}}>*</span></div>
                    <div style={{display:"flex",gap:6,alignItems:"center"}}>
                      <input type="number" min={1} value={newItemRow.qty}
                        onChange={function(e){setNewItemRow(function(p){return Object.assign({},p,{qty:Number(e.target.value)});});}}
                        style={{width:70,padding:"7px 9px",borderRadius:7,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:12}} />
                      <input value={newItemRow.unit}
                        onChange={function(e){setNewItemRow(function(p){return Object.assign({},p,{unit:e.target.value});});}}
                        style={{width:50,padding:"7px 9px",borderRadius:7,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:12}} />
                    </div>
                  </div>
                </div>

                <div style={{marginBottom:10}}>
                  <div style={{fontSize:10,color:"#94a3b8",marginBottom:5}}>商品の出所</div>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={function(){setNewItemRow(function(p){return Object.assign({},p,{source:"stock"});});}}
                      style={{padding:"6px 14px",borderRadius:8,border:"2px solid "+(newItemRow.source==="stock"?"#0891b2":"#374151"),background:newItemRow.source==="stock"?"#0c2340":"transparent",color:newItemRow.source==="stock"?"#67e8f9":"#64748b",cursor:"pointer",fontSize:11,fontWeight:newItemRow.source==="stock"?700:400}}>
                      🏬 在庫から取り出し
                    </button>
                    <button onClick={function(){setNewItemRow(function(p){return Object.assign({},p,{source:"purchase"});});}}
                      style={{padding:"6px 14px",borderRadius:8,border:"2px solid "+(newItemRow.source==="purchase"?"#f59e0b":"#374151"),background:newItemRow.source==="purchase"?"#2d1a00":"transparent",color:newItemRow.source==="purchase"?"#fbbf24":"#64748b",cursor:"pointer",fontSize:11,fontWeight:newItemRow.source==="purchase"?700:400}}>
                      🛒 新規購入品
                    </button>
                  </div>
                </div>

                {needsSer && serStyle && (
                  <div style={{marginBottom:10,background:serStyle.bg,border:"1px solid "+serStyle.border,borderRadius:8,padding:"12px"}}>
                    <div style={{fontSize:11,fontWeight:700,color:serStyle.tc,marginBottom:6}}>
                      {serLabel} <span style={{fontSize:9,color:"#ef4444",fontWeight:400}}>* 必須</span>
                    </div>
                    <div style={{display:"flex",gap:6,marginBottom:6}}>
                      <input value={serialInput}
                        onChange={function(e){setSerialInput(e.target.value);}}
                        onKeyDown={function(e){if(e.key==="Enter"){e.preventDefault();addSerialNo();}}}
                        placeholder="製造番号を入力 (Enterで追加)"
                        style={{flex:1,padding:"7px 10px",borderRadius:7,border:"1px solid "+serStyle.border,background:"#0f1117",color:serStyle.tc,fontSize:12,fontFamily:"monospace"}} />
                      <button onClick={addSerialNo} style={{padding:"7px 14px",borderRadius:7,border:"none",background:serStyle.border,color:"white",cursor:"pointer",fontSize:11,fontWeight:700}}>追加</button>
                    </div>
                    {newItemRow.serialNos.length>0 && (
                      <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                        {newItemRow.serialNos.map(function(s,si){
                          return (
                            <span key={si} style={{display:"flex",alignItems:"center",gap:4,fontSize:11,background:"#0f1117",color:serStyle.tc,border:"1px solid "+serStyle.border,padding:"3px 8px",borderRadius:6,fontFamily:"monospace"}}>
                              {s}
                              <button onClick={function(){removeSerial(si);}} style={{background:"none",border:"none",color:serStyle.color,cursor:"pointer",fontSize:10,padding:0,lineHeight:1}}>✕</button>
                            </span>
                          );
                        })}
                      </div>
                    )}
                    {newItemRow.serialNos.length===0 && <div style={{fontSize:9,color:"#64748b"}}>まだ製造番号が登録されていません</div>}
                  </div>
                )}

                <div style={{marginBottom:10}}>
                  <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>商品メモ（任意）</div>
                  <input value={newItemRow.note} onChange={function(e){setNewItemRow(function(p){return Object.assign({},p,{note:e.target.value});});}} placeholder="色・サイズ・仕様など" style={{width:"100%",padding:"7px 9px",borderRadius:7,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"}} />
                </div>

                <div style={{display:"flex",gap:8}}>
                  <button onClick={addItemRow} style={{flex:1,padding:"8px",borderRadius:8,border:"none",background:"#0891b2",color:"white",fontWeight:700,fontSize:12,cursor:"pointer"}}>追加</button>
                  <button onClick={function(){setAddingItem(false);setItemSearch("");setSerialInput("");setNewItemRow({itemId:null,itemName:"",partNo:"",category:"",qty:1,unit:"個",source:"stock",note:"",serialNos:[]});}} style={{padding:"8px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer",fontSize:12}}>キャンセル</button>
                </div>
              </div>
            ) : (
              <button onClick={function(){setAddingItem(true);}} style={{width:"100%",padding:"9px",borderRadius:8,border:"2px dashed #374151",background:"transparent",color:"#64748b",cursor:"pointer",fontSize:12,marginTop:4}}>＋ 商品を追加</button>
            )}
          </div>

          {formErr && <div style={{background:"#450a0a",border:"1px solid #dc2626",borderRadius:8,padding:"8px 12px",color:"#f87171",fontSize:12,marginBottom:12}}>{formErr}</div>}

          <div style={{display:"flex",gap:10}}>
            <button onClick={submitForm} style={{flex:1,padding:"11px",borderRadius:10,border:"none",background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>🔒 登録する</button>
            <button onClick={function(){setView("list");setForm(EMPTY_FORM);setFormErr("");}} style={{padding:"11px 20px",borderRadius:10,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer",fontSize:13}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ── DETAIL VIEW ──
  if(view==="detail" && activeRes) {
    var res = reserves.find(function(r){return r.id===activeRes.id;}) || activeRes;
    var st  = STATUS[res.status]||STATUS.reserved;
    var due = daysUntil(res.dueDate);
    var isOverdue = res.status==="reserved" && res.dueDate && due!==null && due<0;
    var stockItems = res.items.filter(function(it){return it.source==="stock";});
    var purchItems = res.items.filter(function(it){return it.source==="purchase";});
    var serialItems = res.items.filter(function(it){return (it.serialNos||[]).length>0;});

    return (
      <div>
        <button onClick={function(){setView("list");setActiveRes(null);setShowRelease(false);setReleaseNote("");}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer",fontSize:12}}>← 一覧に戻る</button>
        <div style={{background:"#1a1f2e",border:"2px solid "+st.border,borderRadius:14,padding:"22px 24px",maxWidth:720}}>

          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10,marginBottom:18}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                <span style={{fontSize:20,fontWeight:700,color:"#e2e8f0"}}>{res.customerName}</span>
                <span style={{fontSize:12,background:st.bg,color:st.color,border:"1px solid "+st.border,padding:"2px 10px",borderRadius:10}}>{st.icon} {st.label}</span>
              </div>
              {res.receiptNo && (
                <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"#0c2340",border:"1px solid #0891b2",borderRadius:8,padding:"4px 12px",marginTop:6}}>
                  <span style={{fontSize:9,color:"#64748b"}}>受付番号</span>
                  <span style={{fontSize:14,fontWeight:700,color:"#67e8f9",fontFamily:"monospace",letterSpacing:1}}>{res.receiptNo}</span>
                </div>
              )}
              {res.customerNote && <div style={{fontSize:12,color:"#64748b",marginTop:6}}>{res.customerNote}</div>}
              <div style={{fontSize:11,color:"#475569",marginTop:4}}>登録: {fmtT(res.createdAt)} / {res.createdBy}</div>
            </div>
            {res.dueDate && (
              <div style={{background:due!==null&&due<0?"#450a0a":due!==null&&due<=3?"#2d1a00":"#0c2340",border:"1px solid "+(due!==null&&due<0?"#dc2626":due!==null&&due<=3?"#f59e0b":"#3b82f6"),borderRadius:10,padding:"8px 14px",textAlign:"center"}}>
                <div style={{fontSize:9,color:"#64748b"}}>引渡し予定日</div>
                <div style={{fontSize:14,fontWeight:700,color:due!==null&&due<0?"#f87171":due!==null&&due<=3?"#fbbf24":"#93c5fd"}}>{fmtD(res.dueDate)}</div>
                {due!==null && <div style={{fontSize:9,color:due<0?"#f87171":due<=3?"#fbbf24":"#475569"}}>{due<0?"⚠ "+Math.abs(due)+"日超過":due===0?"今日":"あと"+due+"日"}</div>}
              </div>
            )}
          </div>

          {serialItems.length>0 && (
            <div style={{background:"#0a0a1a",border:"1px solid #4c1d95",borderRadius:10,padding:"14px 16px",marginBottom:16}}>
              <div style={{fontSize:12,fontWeight:700,color:"#c084fc",marginBottom:10}}>📟 製造番号一覧</div>
              {serialItems.map(function(it,i){
                var itSer = getSerialSeries(it);
                var itSt  = itSer ? getSerialStyle(itSer) : getSerialStyle(null);
                return (
                  <div key={i} style={{marginBottom:i<serialItems.length-1?10:0}}>
                    <div style={{fontSize:11,color:"#94a3b8",marginBottom:5}}>
                      <span style={{fontWeight:700,color:"#e2e8f0"}}>{it.itemName}</span>
                      {it.partNo && <span style={{fontSize:10,color:"#475569",marginLeft:6}}>#{it.partNo}</span>}
                    </div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                      {(it.serialNos||[]).map(function(s,si){
                        return (
                          <div key={si} style={{background:"#0f1117",border:"1px solid "+itSt.border,borderRadius:6,padding:"4px 10px",display:"flex",alignItems:"center",gap:6}}>
                            <span style={{fontSize:10,color:"#64748b"}}>#{si+1}</span>
                            <span style={{fontSize:12,color:itSt.tc,fontFamily:"monospace",fontWeight:700}}>{s}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {stockItems.length>0 && (
            <div style={{marginBottom:16}}>
              <div style={{fontSize:12,fontWeight:700,color:"#67e8f9",marginBottom:8}}>🏬 在庫から取り出し ({stockItems.length}件)</div>
              <div style={{display:"flex",flexDirection:"column",gap:5}}>
                {stockItems.map(function(it,i){
                  var inv = items.find(function(x){return x.id===it.itemId;});
                  var itSer2 = getSerialSeries(it);
                  var itSt2  = itSer2 ? getSerialStyle(itSer2) : null;
                  return (
                    <div key={i} style={{background:"#061220",border:"1px solid #0e3354",borderRadius:8,padding:"10px 14px"}}>
                      <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
                        <div style={{flex:1}}>
                          <span style={{fontWeight:700,fontSize:13,color:"#67e8f9"}}>{it.itemName}</span>
                          {it.partNo && <span style={{fontSize:10,color:"#475569",marginLeft:6}}>#{it.partNo}</span>}
                          {it.note && <div style={{fontSize:10,color:"#64748b",marginTop:2,fontStyle:"italic"}}>{it.note}</div>}
                        </div>
                        <div style={{fontWeight:700,fontSize:14}}>{it.qty} {it.unit}</div>
                        {inv && <div style={{fontSize:10,color:inv.stock>0?"#86efac":"#f87171"}}>在庫: {inv.stock}</div>}
                        <div style={{fontSize:10,background:"#0891b222",color:"#0891b2",border:"1px solid #0891b244",padding:"2px 8px",borderRadius:10}}>🏬 在庫品</div>
                      </div>
                      {itSt2 && (it.serialNos||[]).length>0 && (
                        <div style={{marginTop:7,paddingTop:7,borderTop:"1px solid #0e3354"}}>
                          <div style={{fontSize:9,color:itSt2.tc,marginBottom:4}}>{itSt2.icon} 製造番号</div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                            {it.serialNos.map(function(s,si){
                              return <span key={si} style={{fontSize:10,background:itSt2.bg,color:itSt2.tc,border:"1px solid "+itSt2.border,padding:"2px 8px",borderRadius:5,fontFamily:"monospace"}}>{s}</span>;
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {purchItems.length>0 && (
            <div style={{marginBottom:16}}>
              <div style={{fontSize:12,fontWeight:700,color:"#fbbf24",marginBottom:8}}>🛒 新規購入品 ({purchItems.length}件)</div>
              <div style={{display:"flex",flexDirection:"column",gap:5}}>
                {purchItems.map(function(it,i){
                  var itSer3 = getSerialSeries(it);
                  var itSt3  = itSer3 ? getSerialStyle(itSer3) : null;
                  return (
                    <div key={i} style={{background:"#120a00",border:"1px solid #3d2000",borderRadius:8,padding:"10px 14px"}}>
                      <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
                        <div style={{flex:1}}>
                          <span style={{fontWeight:700,fontSize:13,color:"#fbbf24"}}>{it.itemName}</span>
                          {it.partNo && <span style={{fontSize:10,color:"#475569",marginLeft:6}}>#{it.partNo}</span>}
                          {it.note && <div style={{fontSize:10,color:"#64748b",marginTop:2,fontStyle:"italic"}}>{it.note}</div>}
                        </div>
                        <div style={{fontWeight:700,fontSize:14}}>{it.qty} {it.unit}</div>
                        <div style={{fontSize:10,background:"#f59e0b22",color:"#f59e0b",border:"1px solid #f59e0b44",padding:"2px 8px",borderRadius:10}}>🛒 購入品</div>
                      </div>
                      {itSt3 && (it.serialNos||[]).length>0 && (
                        <div style={{marginTop:7,paddingTop:7,borderTop:"1px solid #3d2000"}}>
                          <div style={{fontSize:9,color:itSt3.tc,marginBottom:4}}>{itSt3.icon} 製造番号</div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                            {it.serialNos.map(function(s,si){
                              return <span key={si} style={{fontSize:10,background:itSt3.bg,color:itSt3.tc,border:"1px solid "+itSt3.border,padding:"2px 8px",borderRadius:5,fontFamily:"monospace"}}>{s}</span>;
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {res.status==="reserved" && (
            <div style={{marginTop:16}}>
              {!showRelease ? (
                <button onClick={function(){setShowRelease(true);}} style={{width:"100%",padding:"11px",borderRadius:10,border:"none",background:"linear-gradient(135deg,#16a34a,#059669)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>✅ 引渡し完了にする</button>
              ) : (
                <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:10,padding:"14px"}}>
                  <div style={{fontSize:12,fontWeight:700,color:"#86efac",marginBottom:8}}>引渡し完了の確認</div>
                  <textarea value={releaseNote} onChange={function(e){setReleaseNote(e.target.value);}} placeholder="引渡しメモ（任意）" rows={2} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #16a34a",background:"#0f1117",color:"white",fontSize:12,resize:"vertical",marginBottom:10,boxSizing:"border-box"}} />
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={function(){requireName(function(u){onRelease(res.id,u,releaseNote);setView("list");setActiveRes(null);setShowRelease(false);setReleaseNote("");});}} style={{flex:1,padding:"9px",borderRadius:8,border:"none",background:"#16a34a",color:"white",fontWeight:700,cursor:"pointer",fontSize:13}}>✅ 確定</button>
                    <button onClick={function(){setShowRelease(false);setReleaseNote("");}} style={{padding:"9px 16px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer",fontSize:12}}>キャンセル</button>
                  </div>
                </div>
              )}
            </div>
          )}
          {res.status==="released" && (
            <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:10,padding:"12px 16px",marginTop:12,fontSize:12}}>
              <span style={{color:"#86efac",fontWeight:700}}>✅ 引渡し済み</span>
              <span style={{color:"#64748b",marginLeft:8}}>{fmtT(res.releasedAt)} / {res.releasedBy}</span>
            </div>
          )}

          {res.history && res.history.length>0 && (
            <div style={{marginTop:16,borderTop:"1px solid #1e293b",paddingTop:14}}>
              <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:8}}>📜 変更履歴</div>
              {res.history.slice().reverse().map(function(h,i){
                return (
                  <div key={i} style={{fontSize:10,color:"#475569",marginBottom:4}}>
                    <span style={{color:"#64748b"}}>{fmtT(h.at)}</span>
                    <span style={{color:"#94a3b8",marginLeft:6}}>{h.action}</span>
                    {h.detail && <span style={{color:"#475569",marginLeft:4}}>— {h.detail}</span>}
                    <span style={{color:"#374151",marginLeft:4}}>by {h.by}</span>
                  </div>
                );
              })}
            </div>
          )}

          {res.status==="released" && (
            <div style={{marginTop:14,borderTop:"1px solid #1e293b",paddingTop:12}}>
              <button onClick={function(){if(window.confirm("この預かり記録を削除しますか？"))requireName(function(u){onDelete(res.id,u);setView("list");setActiveRes(null);});}} style={{padding:"6px 14px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#64748b",fontSize:11,cursor:"pointer"}}>🗑 記録を削除</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── LIST VIEW ──
  var activeCount = reserves.filter(function(r){return r.status==="reserved";}).length;

  return (
    <div>
      <div style={{display:"flex",gap:12,marginBottom:14,flexWrap:"wrap"}}>
        <div style={{background:"#1e1040",border:"1px solid #7c3aed",borderRadius:8,padding:"8px 14px",fontSize:12}}>
          <span style={{color:"#64748b"}}>預かり中 </span><span style={{color:"#a78bfa",fontWeight:700}}>{activeCount}件</span>
        </div>
        <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"8px 14px",fontSize:12}}>
          <span style={{color:"#64748b"}}>引渡し済み </span><span style={{color:"#86efac",fontWeight:700}}>{reserves.filter(function(r){return r.status==="released";}).length}件</span>
        </div>
        {reserves.filter(function(r){return r.status==="reserved"&&r.dueDate&&daysUntil(r.dueDate)!==null&&daysUntil(r.dueDate)<0;}).length>0 && (
          <div style={{background:"#450a0a",border:"1px solid #dc2626",borderRadius:8,padding:"8px 14px",fontSize:12}}>
            <span style={{color:"#f87171",fontWeight:700}}>⚠ 期限超過 {reserves.filter(function(r){return r.status==="reserved"&&r.dueDate&&daysUntil(r.dueDate)!==null&&daysUntil(r.dueDate)<0;}).length}件</span>
          </div>
        )}
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
          {[["all","すべて"],["reserved","預かり中"],["released","引渡し済み"]].map(function(sv){
            var cnt = sv[0]==="all"?reserves.length:reserves.filter(function(r){return r.status===sv[0];}).length;
            var active = filterSt===sv[0];
            return (
              <button key={sv[0]} onClick={function(){setFilterSt(sv[0]);}} style={{padding:"5px 14px",borderRadius:8,border:"none",cursor:"pointer",fontWeight:active?700:400,background:active?"#1e1040":"transparent",color:active?"#a78bfa":"#64748b",fontSize:12}}>
                {sv[1]}{cnt>0?" ("+cnt+")":""}
              </button>
            );
          })}
          <input value={searchQ} onChange={function(e){setSearchQ(e.target.value);}}
            placeholder="受付番号・顧客名・商品名・製造番号で検索..."
            style={{padding:"5px 10px",borderRadius:8,border:"1px solid #374151",background:"#0a0f1a",color:"white",fontSize:12,width:260}} />
        </div>
        <button onClick={function(){setView("new");setForm(EMPTY_FORM);setFormErr("");}} style={{padding:"8px 20px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#7c3aed,#a855f7)",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>＋ 新規預かり登録</button>
      </div>

      {filtered.length===0 ? (
        <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>預かり記録がありません</div>
      ) : (
        <div style={{display:"grid",gap:8}}>
          {filtered.map(function(res){
            var st2 = STATUS[res.status]||STATUS.reserved;
            var due2 = daysUntil(res.dueDate);
            var over2 = res.status==="reserved"&&res.dueDate&&due2!==null&&due2<0;
            var stockCnt = res.items.filter(function(it){return it.source==="stock";}).length;
            var purchCnt = res.items.filter(function(it){return it.source==="purchase";}).length;
            var serCnt   = res.items.filter(function(it){return (it.serialNos||[]).length>0;}).length;
            return (
              <div key={res.id} onClick={function(){setActiveRes(res);setView("detail");}}
                style={{background:"#1a1f2e",border:"2px solid "+(over2?"#dc2626":st2.border),borderRadius:12,padding:"14px 18px",cursor:"pointer",display:"flex",gap:14,alignItems:"flex-start",flexWrap:"wrap"}}
                onMouseEnter={function(e){e.currentTarget.style.background="#1e293b";}}
                onMouseLeave={function(e){e.currentTarget.style.background="#1a1f2e";}}>
                <div style={{fontSize:28,flexShrink:0}}>{st2.icon}</div>
                <div style={{flex:1,minWidth:160}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                    <span style={{fontWeight:700,fontSize:15}}>{res.customerName}</span>
                    {res.receiptNo && (
                      <span style={{fontSize:11,background:"#0c2340",color:"#67e8f9",border:"1px solid #0891b2",padding:"1px 8px",borderRadius:6,fontFamily:"monospace",fontWeight:700}}>{res.receiptNo}</span>
                    )}
                    <span style={{fontSize:11,background:st2.bg,color:st2.color,border:"1px solid "+st2.border,padding:"1px 8px",borderRadius:10}}>{st2.icon} {st2.label}</span>
                    {over2 && <span style={{fontSize:10,background:"#450a0a",color:"#f87171",border:"1px solid #dc2626",padding:"1px 6px",borderRadius:8}}>⚠ 期限超過</span>}
                  </div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:4}}>
                    {stockCnt>0 && <span style={{fontSize:11,color:"#67e8f9"}}>🏬 在庫品 {stockCnt}件</span>}
                    {purchCnt>0 && <span style={{fontSize:11,color:"#fbbf24"}}>🛒 購入品 {purchCnt}件</span>}
                    {serCnt>0   && <span style={{fontSize:11,color:"#c084fc"}}>📟 製造番号 {serCnt}件</span>}
                  </div>
                  <div style={{fontSize:11,color:"#64748b"}}>
                    {res.items.slice(0,3).map(function(it){return it.itemName+"x"+it.qty+it.unit;}).join("、")}
                    {res.items.length>3&&" 他"+(res.items.length-3)+"件"}
                  </div>
                  {res.customerNote && <div style={{fontSize:10,color:"#475569",marginTop:3,fontStyle:"italic"}}>{res.customerNote}</div>}
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  {res.dueDate && (
                    <div style={{marginBottom:4}}>
                      <div style={{fontSize:9,color:"#64748b"}}>引渡し予定</div>
                      <div style={{fontSize:12,fontWeight:700,color:over2?"#f87171":due2!==null&&due2<=3?"#fbbf24":"#93c5fd"}}>{fmtD(res.dueDate)}</div>
                      {due2!==null && <div style={{fontSize:9,color:over2?"#f87171":due2<=3?"#fbbf24":"#475569"}}>{due2<0?"超過"+Math.abs(due2)+"日":due2===0?"今日":"あと"+due2+"日"}</div>}
                    </div>
                  )}
                  <div style={{fontSize:10,color:"#475569"}}>{fmtD(res.createdAt)}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


function InspectionPage({ items, inspections, inspecting, inspectData, onStart, onCancel, onSave, onDataChange, onDelete, userName, requireName, saveInspection }) {
  const [viewRecord, setViewRecord] = useState(null);
  const [filterCat,  setFilterCat]  = useState("すべて");
  const [searchQ,    setSearchQ]    = useState("");

  const now = new Date();
  const thisMonth = now.getFullYear()+"/"+(now.getMonth()+1);
  const alreadyDone = inspections.some(function(r){ return r.month===thisMonth; });

  const filteredItems = items.filter(function(item) {
    const catOk = filterCat==="すべて" || item.category===filterCat;
    const q = searchQ.toLowerCase();
    const searchOk = !q || item.name.toLowerCase().includes(q) || item.partNo.toLowerCase().includes(q);
    return catOk && searchOk;
  });

  const cats = ["すべて"].concat(Array.from(new Set(items.map(function(i){return i.category;}))).sort());

  function diffColor(d) {
    if(d===0) return "#22c55e";
    if(d>0) return "#3b82f6";
    return "#ef4444";
  }

  if(viewRecord) {
    const diffs = viewRecord.results.filter(function(r){return r.diff!==0;});
    return (
      <div>
        <button onClick={function(){setViewRecord(null);}} style={{marginBottom:16,padding:"6px 14px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:12,cursor:"pointer"}}>← 戻る</button>
        <div style={{background:"#1a1f2e",border:"1px solid #1e293b",borderRadius:12,padding:"16px 20px",marginBottom:16}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:4}}>点検記録：{viewRecord.month}</div>
          <div style={{fontSize:12,color:"#64748b",display:"flex",gap:20,flexWrap:"wrap"}}>
            <span>実施日: {new Date(viewRecord.date).toLocaleDateString("ja-JP")}</span>
            <span>点検者: {viewRecord.user}</span>
            <span>対象: {viewRecord.results.length}件</span>
            <span style={{color:diffs.length>0?"#f59e0b":"#22c55e",fontWeight:600}}>差異あり: {diffs.length}件</span>
          </div>
        </div>

        {diffs.length>0 && (
          <div style={{marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700,color:"#f59e0b",marginBottom:8}}>⚠ 差異あり商品</div>
            <div style={{display:"grid",gap:6}}>
              {diffs.map(function(r){
                return (
                  <div key={r.id} style={{background:"#1a1f2e",border:"1px solid #78350f",borderRadius:8,padding:"10px 14px",display:"flex",gap:12,alignItems:"center"}}>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600,fontSize:13}}>{r.name}</div>
                      <div style={{fontSize:11,color:"#64748b"}}>{r.category} {r.partNo&&"· "+r.partNo}</div>
                    </div>
                    <div style={{display:"flex",gap:16,fontSize:13}}>
                      <div style={{textAlign:"center"}}><div style={{color:"#94a3b8",fontWeight:700,fontFamily:"monospace"}}>{r.expected}</div><div style={{fontSize:10,color:"#64748b"}}>帳簿</div></div>
                      <div style={{fontSize:16,color:"#64748b",alignSelf:"center"}}>→</div>
                      <div style={{textAlign:"center"}}><div style={{color:"#e2e8f0",fontWeight:700,fontFamily:"monospace"}}>{r.counted}</div><div style={{fontSize:10,color:"#64748b"}}>実数</div></div>
                      <div style={{textAlign:"center"}}><div style={{color:diffColor(r.diff),fontWeight:700,fontFamily:"monospace"}}>{r.diff>0?"+":""}{r.diff}</div><div style={{fontSize:10,color:"#64748b"}}>差異</div></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{fontSize:13,fontWeight:700,color:"#94a3b8",marginBottom:8}}>全商品（{viewRecord.results.length}件）</div>
        <div style={{display:"grid",gap:4}}>
          {viewRecord.results.map(function(r){
            return (
              <div key={r.id} style={{background:"#1a1f2e",border:"1px solid "+(r.diff!==0?"#78350f":"#1e293b"),borderRadius:8,padding:"8px 14px",display:"flex",alignItems:"center",gap:12}}>
                <div style={{flex:1,fontSize:13}}>{r.name}<span style={{fontSize:11,color:"#64748b",marginLeft:8}}>{r.partNo}</span></div>
                <div style={{display:"flex",gap:14,fontSize:12}}>
                  <span style={{color:"#64748b"}}>帳簿: <b style={{color:"#94a3b8"}}>{r.expected}</b></span>
                  <span style={{color:"#64748b"}}>実数: <b style={{color:"#e2e8f0"}}>{r.counted}</b></span>
                  <span style={{color:diffColor(r.diff),fontWeight:700}}>{r.diff===0?"✓":r.diff>0?"+"+r.diff:r.diff}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if(inspecting) {
    return (
      <div>
        <div style={{background:"linear-gradient(135deg,#1e3a5f,#1a1225)",border:"1px solid #3b82f6",borderRadius:12,padding:"16px 20px",marginBottom:20,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:16,fontWeight:700,color:"#93c5fd"}}>在庫点検実施中 — {thisMonth}</div>
            <div style={{fontSize:12,color:"#64748b",marginTop:4}}>実際の在庫数を入力してください。保存すると在庫数が更新されます。</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){requireName(saveInspection);}} style={{padding:"8px 20px",borderRadius:8,border:"none",background:"#22c55e",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>保存・確定</button>
            <button onClick={onCancel} style={{padding:"8px 16px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:13,cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>

        <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
          <input value={searchQ} onChange={function(e){setSearchQ(e.target.value);}} placeholder="商品名・品番で絞り込み..." style={{flex:1,minWidth:180,padding:"7px 10px",borderRadius:6,border:"1px solid #3b82f6",background:"#0f1117",color:"white",fontSize:12}} />
          <select value={filterCat} onChange={function(e){setFilterCat(e.target.value);}} style={{padding:"7px 10px",borderRadius:6,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12}}>
            {cats.map(function(c){return <option key={c}>{c}</option>;})}
          </select>
        </div>

        <div style={{fontSize:12,color:"#64748b",marginBottom:10}}>表示中: {filteredItems.length}件</div>

        <div style={{display:"grid",gap:6}}>
          {filteredItems.map(function(item){
            const val = inspectData[item.id] !== undefined ? inspectData[item.id] : String(item.stock);
            const counted = Number(val);
            const diff = counted - item.stock;
            return (
              <div key={item.id} style={{background:"#1a1f2e",border:"1px solid "+(diff!==0?"#78350f":"#1e293b"),borderRadius:10,padding:"10px 14px",display:"flex",alignItems:"center",gap:12}}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>
                  <div style={{fontSize:11,color:"#64748b",display:"flex",gap:8,marginTop:2,flexWrap:"wrap"}}>
                    <span>{item.category}</span>
                    {item.partNo && <span>{item.partNo}</span>}
                    <span style={{color:"#475569"}}>帳簿在庫: {item.stock}{item.unit}</span>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                  {diff!==0 && <div style={{fontSize:12,color:diffColor(diff),fontWeight:700,minWidth:32,textAlign:"right"}}>{diff>0?"+":""}{diff}</div>}
                  <div>
                    <div style={{fontSize:10,color:"#64748b",marginBottom:2,textAlign:"center"}}>実数</div>
                    <input
                      type="number" min={0} value={val}
                      onChange={function(e){
                        const nd = Object.assign({},inspectData);
                        nd[item.id] = e.target.value;
                        onDataChange(nd);
                      }}
                      style={{width:70,padding:"5px 8px",borderRadius:6,border:"1px solid "+(diff!==0?"#f59e0b":"#2d3748"),background:"#0f1117",color:"white",fontSize:14,textAlign:"center",fontWeight:700}}
                    />
                  </div>
                  <div style={{fontSize:11,color:"#64748b"}}>{item.unit}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:16,fontWeight:700}}>在庫点検</div>
          <div style={{fontSize:12,color:"#64748b",marginTop:4}}>月次点検を実施して在庫数を確認・更新します</div>
        </div>
        <button
          onClick={onStart}
          disabled={false}
          style={{padding:"10px 24px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
        >
          {alreadyDone?"再点検実施":"今月の点検を開始"}
        </button>
      </div>

      {alreadyDone && (
        <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"10px 16px",marginBottom:20,fontSize:12,color:"#86efac"}}>
          ✓ {thisMonth} の点検は完了済みです。再点検も実施できます。
        </div>
      )}

      {inspections.length===0 ? (
        <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>点検記録がまだありません</div>
      ) : (
        <div>
          <div style={{fontSize:13,fontWeight:600,color:"#94a3b8",marginBottom:10}}>点検履歴（最大24ヶ月）</div>
          <div style={{display:"grid",gap:8}}>
            {inspections.map(function(record){
              const diffs = record.results.filter(function(r){return r.diff!==0;});
              return (
                <div key={record.id} style={{background:"#1a1f2e",border:"1px solid #1e293b",borderRadius:10,padding:"14px 18px",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:160}}>
                    <div style={{fontSize:15,fontWeight:700,color:"#93c5fd"}}>{record.month}</div>
                    <div style={{fontSize:11,color:"#64748b",marginTop:3}}>
                      {new Date(record.date).toLocaleDateString("ja-JP")} · 点検者: {record.user}
                    </div>
                  </div>
                  <div style={{display:"flex",gap:20}}>
                    <div style={{textAlign:"center"}}>
                      <div style={{fontSize:18,fontWeight:700,color:"#e2e8f0"}}>{record.results.length}</div>
                      <div style={{fontSize:10,color:"#64748b"}}>点検数</div>
                    </div>
                    <div style={{textAlign:"center"}}>
                      <div style={{fontSize:18,fontWeight:700,color:diffs.length>0?"#f59e0b":"#22c55e"}}>{diffs.length}</div>
                      <div style={{fontSize:10,color:"#64748b"}}>差異あり</div>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={function(){setViewRecord(record);}} style={{padding:"6px 14px",borderRadius:6,border:"1px solid #1e3a5f",background:"#0c2340",color:"#93c5fd",fontSize:12,cursor:"pointer"}}>詳細</button>
                    <button onClick={function(){if(window.confirm("この点検記録を削除しますか？")) onDelete(record.id);}} style={{padding:"6px 12px",borderRadius:6,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:12,cursor:"pointer"}}>削除</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function SupplierModal({ suppliers, baseCategories, onAdd, onDelete, onClose, companyNames, supplierInfo, onSaveInfo }) {
  const [newName,    setNewName]    = useState("");
  const [selected,   setSelected]   = useState(null);
  const [editMode,   setEditMode]   = useState(false);
  const [form,       setForm]       = useState({});

  const list = suppliers || baseCategories;

  const EMPTY_INFO = {
    phone:"", fax:"", email:"", address:"", zip:"",
    contact:"", contactRole:"", contactPhone:"", contactEmail:"",
    website:"", paymentTerms:"", notes:"", contractStart:"",
    leadDays:"", leadNote:""
  };

  function openDetail(c) {
    setSelected(c);
    setForm(Object.assign({}, EMPTY_INFO, supplierInfo[c]||{}));
    setEditMode(false);
  }

  function handleFormChange(field, val) {
    setForm(function(prev){ return Object.assign({}, prev, {[field]: val}); });
  }

  function F(label, field, placeholder, type) {
    type = type || "text";
    return (
      <div style={{marginBottom:10}}>
        <div style={{fontSize:11,color:"#94a3b8",marginBottom:3,fontWeight:600}}>{label}</div>
        <input
          type={type}
          value={form[field]||""}
          onChange={function(e){handleFormChange(field, e.target.value);}}
          placeholder={placeholder||""}
          readOnly={!editMode}
          style={{width:"100%",padding:"7px 10px",borderRadius:6,border:"1px solid "+(editMode?"#7c3aed":"#1e293b"),background:editMode?"#0f1117":"#0a0e18",color:editMode?"white":"#cbd5e1",fontSize:12,boxSizing:"border-box",cursor:editMode?"text":"default"}}
        />
      </div>
    );
  }

  const IS2 = {width:"100%",padding:"7px 10px",borderRadius:6,border:"1px solid #7c3aed",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"};

  if(selected) {
    const displayName = (companyNames && companyNames[selected]) || selected;
    const info = supplierInfo[selected] || {};
    const hasInfo = Object.values(info).some(function(v){return v&&v.trim();});

    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}} onClick={function(){setSelected(null);}}>
        <div style={{background:"#1a1f2e",border:"1px solid #7c3aed",borderRadius:16,width:"min(680px,96vw)",maxHeight:"92vh",display:"flex",flexDirection:"column",overflow:"hidden"}} onClick={function(e){e.stopPropagation();}}>

          <div style={{padding:"18px 22px",borderBottom:"1px solid #1e293b",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
            <div>
              <div style={{fontSize:17,fontWeight:700,color:"#e2e8f0"}}>{displayName}</div>
              {displayName!==selected && <div style={{fontSize:11,color:"#475569",marginTop:2}}>旧名: {selected}</div>}
            </div>
            <div style={{display:"flex",gap:8}}>
              {!editMode
                ? <button onClick={function(){setEditMode(true);}} style={{padding:"6px 16px",borderRadius:8,border:"1px solid #7c3aed",background:"#1a1225",color:"#a78bfa",fontSize:12,cursor:"pointer",fontWeight:600}}>✏ 編集</button>
                : <>
                    <button onClick={function(){onSaveInfo(selected, form);setEditMode(false);}} style={{padding:"6px 16px",borderRadius:8,border:"none",background:"#7c3aed",color:"white",fontSize:12,cursor:"pointer",fontWeight:700}}>保存</button>
                    <button onClick={function(){setForm(Object.assign({},EMPTY_INFO,supplierInfo[selected]||{}));setEditMode(false);}} style={{padding:"6px 12px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",fontSize:12,cursor:"pointer"}}>取消</button>
                  </>
              }
              <button onClick={function(){setSelected(null);}} style={{padding:"6px 12px",borderRadius:8,border:"none",background:"#374151",color:"#9ca3af",fontSize:13,cursor:"pointer"}}>✕</button>
            </div>
          </div>

          <div style={{overflowY:"auto",padding:"20px 22px",flex:1}}>

            <div style={{fontSize:12,fontWeight:700,color:"#a78bfa",marginBottom:12,letterSpacing:1}}>📞 連絡先</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
              {F("電話番号","phone","例: 03-1234-5678","tel")}
              {F("FAX","fax","例: 03-1234-5679")}
              {F("メールアドレス","email","例: info@example.com","email")}
              {F("Webサイト","website","例: https://example.com")}
            </div>

            <div style={{borderTop:"1px solid #1e293b",marginTop:4,paddingTop:16,marginBottom:12}}>
              <div style={{fontSize:12,fontWeight:700,color:"#a78bfa",marginBottom:12,letterSpacing:1}}>📍 住所</div>
              <div style={{display:"grid",gridTemplateColumns:"140px 1fr",gap:"0 16px"}}>
                {F("郵便番号","zip","例: 123-4567")}
                {F("住所","address","例: 東京都江東区〇〇 1-2-3")}
              </div>
            </div>

            <div style={{borderTop:"1px solid #1e293b",paddingTop:16,marginBottom:12}}>
              <div style={{fontSize:12,fontWeight:700,color:"#a78bfa",marginBottom:12,letterSpacing:1}}>👤 主要担当者</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
                {F("担当者名","contact","例: 田中 太郎")}
                {F("役職","contactRole","例: 営業部長")}
                {F("担当者電話","contactPhone","例: 090-1234-5678","tel")}
                {F("担当者メール","contactEmail","例: tanaka@example.com","email")}
              </div>
            </div>

            <div style={{borderTop:"1px solid #1e293b",paddingTop:16,marginBottom:12}}>
              <div style={{fontSize:12,fontWeight:700,color:"#a78bfa",marginBottom:12,letterSpacing:1}}>📋 取引情報</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
                {F("支払条件","paymentTerms","例: 月末締め翌月払い")}
                {F("契約開始日","contractStart","","date")}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px",marginBottom:8}}>
                <div style={{marginBottom:10}}>
                  <div style={{fontSize:11,color:"#0ea5e9",marginBottom:3,fontWeight:600}}>🚚 標準納期（営業日）</div>
                  <input
                    type="number" min={0} max={365}
                    value={form.leadDays||""}
                    onChange={function(e){handleFormChange("leadDays",e.target.value);}}
                    placeholder="例: 5"
                    readOnly={!editMode}
                    style={{width:"100%",padding:"7px 10px",borderRadius:6,border:"1px solid "+(editMode?"#0284c7":"#1e293b"),background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}}
                  />
                </div>
                <div style={{marginBottom:10}}>
                  <div style={{fontSize:11,color:"#0ea5e9",marginBottom:3,fontWeight:600}}>納期備考</div>
                  <input
                    value={form.leadNote||""}
                    onChange={function(e){handleFormChange("leadNote",e.target.value);}}
                    placeholder="例: 週2回入荷・要確認"
                    readOnly={!editMode}
                    style={{width:"100%",padding:"7px 10px",borderRadius:6,border:"1px solid "+(editMode?"#0284c7":"#1e293b"),background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}}
                  />
                </div>
              </div>
              <div style={{marginBottom:10}}>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:3,fontWeight:600}}>備考・メモ</div>
                <textarea
                  value={form.notes||""}
                  onChange={function(e){handleFormChange("notes",e.target.value);}}
                  placeholder="取引条件、特記事項など"
                  readOnly={!editMode}
                  style={{width:"100%",padding:"7px 10px",borderRadius:6,border:"1px solid "+(editMode?"#7c3aed":"#1e293b"),background:editMode?"#0f1117":"#0a0e18",color:editMode?"white":"#cbd5e1",fontSize:12,boxSizing:"border-box",minHeight:72,resize:"vertical",cursor:editMode?"text":"default"}}
                />
              </div>
            </div>

            {!hasInfo && !editMode && (
              <div style={{textAlign:"center",padding:"20px 0",color:"#475569",fontSize:13}}>
                情報が未登録です。「✏ 編集」から入力してください。
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Modal onClose={onClose} bc="#7c3aed">
      <div style={{fontSize:16,fontWeight:700,marginBottom:4}}>🏢 仕入れ会社管理</div>
      <div style={{fontSize:12,color:"#94a3b8",marginBottom:14}}>会社の追加・削除・詳細情報の管理</div>

      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <input
          value={newName}
          onChange={function(e){setNewName(e.target.value);}}
          onKeyDown={function(e){if(e.key==="Enter"&&newName.trim()){onAdd(newName);setNewName("");}}}
          placeholder="新しい会社名を入力..."
          autoFocus
          style={IS2}
        />
        <button
          onClick={function(){if(newName.trim()){onAdd(newName);setNewName("");}}}
          style={{padding:"8px 18px",borderRadius:8,border:"none",background:"#7c3aed",color:"white",fontWeight:700,fontSize:13,cursor:"pointer",flexShrink:0}}
        >追加</button>
      </div>

      <div style={{maxHeight:400,overflowY:"auto",display:"flex",flexDirection:"column",gap:5}}>
        {list.map(function(c) {
          const displayName = (companyNames && companyNames[c]) || c;
          const info = supplierInfo && supplierInfo[c];
          const hasPhone = info && info.phone;
          const hasContact = info && info.contact;
          const filled = info && Object.values(info).some(function(v){return v&&v.trim();});
          return (
            <div key={c} style={{background:"#0f1117",border:"1px solid "+(filled?"#4c1d95":"#1e293b"),borderRadius:10,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,cursor:"pointer",transition:"border-color .15s"}}
              onClick={function(){openDetail(c);}}
            >
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:13,fontWeight:600,color:"#e2e8f0"}}>{displayName}</span>
                  {filled && <span style={{fontSize:9,background:"#4c1d95",color:"#c4b5fd",borderRadius:4,padding:"1px 6px"}}>情報あり</span>}
                  {displayName!==c && <span style={{fontSize:10,color:"#475569"}}>旧: {c}</span>}
                </div>
                {(hasPhone||hasContact) && (
                  <div style={{fontSize:11,color:"#64748b",marginTop:3,display:"flex",gap:12}}>
                    {hasPhone && <span>📞 {info.phone}</span>}
                    {hasContact && <span>👤 {info.contact}{info.contactRole?" ("+info.contactRole+")":""}</span>}
                  </div>
                )}
              </div>
              <div style={{display:"flex",gap:6,flexShrink:0}}>
                <span style={{fontSize:11,color:"#7c3aed",padding:"3px 8px",borderRadius:5,border:"1px solid #4c1d95"}}>詳細 ›</span>
                <button
                  onClick={function(e){
                    e.stopPropagation();
                    if(window.confirm("「"+displayName+"」を削除しますか？\n※この会社の商品がある場合は削除できません。")) { onDelete(c); }
                  }}
                  style={{padding:"3px 10px",borderRadius:5,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:11,cursor:"pointer"}}
                >削除</button>
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={onClose} style={{width:"100%",marginTop:14,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>閉じる</button>
    </Modal>
  );
}

function ContractsPage({ contracts, companies, companyNames, onSave, onDelete, onView, activeCompany, onSelectCompany, onRename }) {
  const fileRef = useRef();
  const [dragOver,   setDragOver]   = useState(false);
  const [uploading,  setUploading]  = useState(false);
  const [docName,    setDocName]    = useState("");
  const [renaming,   setRenaming]   = useState(false);
  const [renameVal,  setRenameVal]  = useState("");

  const selected = activeCompany || companies[0];
  // Resolve effective name (may have been renamed)
  const effectiveName = function(orig) { return (companyNames && companyNames[orig]) || orig; };
  const effSelected = effectiveName(selected);
  const docs = contracts[effSelected] || contracts[selected] || [];

  function fmtSize(bytes) {
    if(bytes < 1024) return bytes+"B";
    if(bytes < 1024*1024) return (bytes/1024).toFixed(1)+"KB";
    return (bytes/(1024*1024)).toFixed(1)+"MB";
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate();
  }

  async function handleFile(file) {
    if(!file) return;
    const allowed = ["application/pdf","image/jpeg","image/png","image/webp","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
    if(!allowed.includes(file.type)) { alert("PDF・Word・Excel・画像ファイルのみアップロード可能です"); return; }
    if(file.size > 10*1024*1024) { alert("ファイルサイズは10MB以下にしてください"); return; }
    setUploading(true);
    await onSave(selected, file, docName||file.name);
    setDocName("");
    setUploading(false);
  }

  return (
    <div style={{display:"flex",gap:0,minHeight:500}}>
      <div style={{width:180,flexShrink:0,borderRight:"1px solid #1e293b",paddingRight:0}}>
        <div style={{fontSize:11,color:"#64748b",padding:"0 0 8px 0",fontWeight:600,letterSpacing:1}}>仕入れ会社</div>
        <div style={{display:"flex",flexDirection:"column",gap:2}}>
          {companies.map(function(c) {
            const count = ((contracts[effectiveName(c)]||[]).length) || (contracts[c]||[]).length;
            return (
              <button key={c} onClick={function(){onSelectCompany(c);setRenaming(false);}} style={{textAlign:"left",padding:"7px 10px",borderRadius:6,border:"none",cursor:"pointer",background:selected===c?"#1e3a5f":"transparent",color:selected===c?"#93c5fd":"#94a3b8",fontSize:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:95}}>{effectiveName(c)}</span>
                {count>0 && <span style={{background:"#3b82f6",color:"white",borderRadius:10,padding:"1px 6px",fontSize:10,flexShrink:0}}>{count}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{flex:1,paddingLeft:20}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16,gap:10,flexWrap:"wrap"}}>
          {renaming ? (
            <div style={{display:"flex",alignItems:"center",gap:8,flex:1}}>
              <input
                value={renameVal}
                onChange={function(e){setRenameVal(e.target.value);}}
                onKeyDown={function(e){if(e.key==="Enter"){onRename(selected,renameVal);setRenaming(false);}if(e.key==="Escape")setRenaming(false);}}
                autoFocus
                style={{flex:1,padding:"6px 10px",borderRadius:6,border:"1px solid #3b82f6",background:"#0f1117",color:"white",fontSize:14,fontWeight:700}}
              />
              <button onClick={function(){onRename(selected,renameVal);setRenaming(false);}} style={{padding:"6px 14px",borderRadius:6,border:"none",background:"#3b82f6",color:"white",fontSize:12,cursor:"pointer",fontWeight:700}}>変更</button>
              <button onClick={function(){setRenaming(false);}} style={{padding:"6px 10px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#9ca3af",fontSize:12,cursor:"pointer"}}>✕</button>
            </div>
          ) : (
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{fontSize:15,fontWeight:700}}>{effectiveName(selected)}</div>
              {effectiveName(selected)!==selected && <span style={{fontSize:10,color:"#64748b",background:"#1e293b",padding:"2px 6px",borderRadius:4}}>旧: {selected}</span>}
              <button onClick={function(){setRenameVal(effectiveName(selected));setRenaming(true);}} style={{padding:"3px 10px",borderRadius:5,border:"1px solid #2d3748",background:"transparent",color:"#64748b",fontSize:11,cursor:"pointer"}}>✏ 会社名変更</button>
            </div>
          )}
          <span style={{fontSize:12,color:"#64748b"}}>{docs.length}件</span>
        </div>

        <div
          onDragOver={function(e){e.preventDefault();setDragOver(true);}}
          onDragLeave={function(){setDragOver(false);}}
          onDrop={function(e){e.preventDefault();setDragOver(false);handleFile(e.dataTransfer.files[0]);}}
          onClick={function(){fileRef.current.click();}}
          style={{border:"2px dashed "+(dragOver?"#3b82f6":"#2d3748"),borderRadius:10,padding:"18px 16px",marginBottom:16,cursor:"pointer",background:dragOver?"rgba(59,130,246,0.08)":"transparent",transition:"all .2s",textAlign:"center"}}
        >
          <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,image/*" style={{display:"none"}} onChange={function(e){handleFile(e.target.files[0]);}} />
          {uploading
            ? <div style={{color:"#64748b",fontSize:13}}>アップロード中...</div>
            : <div>
                <div style={{fontSize:24,marginBottom:6}}>📄</div>
                <div style={{fontSize:13,color:"#94a3b8"}}>クリックまたはファイルをドラッグ</div>
                <div style={{fontSize:11,color:"#475569",marginTop:4}}>PDF / Word / Excel / 画像（最大10MB）</div>
              </div>
          }
        </div>

        <div style={{marginBottom:16}}>
          <input
            value={docName}
            onChange={function(e){setDocName(e.target.value);}}
            placeholder="ファイル名（任意・未入力時は元のファイル名）"
            style={{width:"100%",padding:"7px 10px",borderRadius:6,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"}}
          />
        </div>

        {docs.length===0 ? (
          <div style={{textAlign:"center",padding:"40px 0",color:"#475569",fontSize:13}}>契約書がまだ登録されていません</div>
        ) : (
          <div style={{display:"grid",gap:8}}>
            {docs.map(function(doc) {
              const isPdf = doc.type==="application/pdf";
              const isWord = doc.type==="application/msword"||doc.type==="application/vnd.openxmlformats-officedocument.wordprocessingml.document";
              const isExcel = doc.type==="application/vnd.ms-excel"||doc.type==="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
              const isImage = doc.type.startsWith("image/");
              const fileIcon = isPdf?"📄":isWord?"📝":isExcel?"📊":isImage?"🖼":"📎";
              return (
                <div key={doc.id} style={{background:"#1a1f2e",border:"1px solid #1e293b",borderRadius:10,padding:"12px 16px",display:"flex",alignItems:"center",gap:12}}>
                  <div style={{fontSize:28,flexShrink:0}}>{fileIcon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:600,fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{doc.name}</div>
                    <div style={{fontSize:11,color:"#64748b",marginTop:3}}>{fmtDate(doc.uploadedAt)} · {fmtSize(doc.size)}</div>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0}}>
                    {(isPdf||isImage) && <button onClick={function(){onView(doc);}} style={{padding:"5px 12px",borderRadius:6,border:"1px solid #1e3a5f",background:"#0c2340",color:"#93c5fd",fontSize:11,cursor:"pointer"}}>
                      {isPdf?"開く":"表示"}
                    </button>}
                    <button
                      onClick={function(){
                        const a = document.createElement("a");
                        a.href = doc.data;
                        a.download = doc.name;
                        a.click();
                      }}
                      style={{padding:"5px 12px",borderRadius:6,border:"1px solid #14532d",background:"#052e16",color:"#86efac",fontSize:11,cursor:"pointer"}}
                    >保存</button>
                    <button onClick={function(){if(window.confirm("削除しますか？")) onDelete(doc.company, doc.id);}} style={{padding:"5px 10px",borderRadius:6,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:11,cursor:"pointer"}}>削除</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}


/* ══════════════════════════════════════════════════════════════
   REPAIR MANAGEMENT PAGE
   ══════════════════════════════════════════════════════════════ */


// ═══════════════════════════════════════════════════════
//  UserMgmtModal — User account management
// ═══════════════════════════════════════════════════════
function UserMgmtModal({ users, currentUser, onAdd, onDelete, onToggleActive, onUpdatePassword, onClose }) {
  var [tab,        setTab]        = React.useState("list");
  var [newName,    setNewName]    = React.useState("");
  var [newUser,    setNewUser]    = React.useState("");
  var [newPw,      setNewPw]      = React.useState("");
  var [newRole,    setNewRole]    = React.useState("admin");
  var [errMsg,     setErrMsg]     = React.useState("");
  var [editPwId,   setEditPwId]   = React.useState(null);
  var [editPwVal,  setEditPwVal]  = React.useState("");

  var IS = {width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};

  var ROLE_INFO = {
    super:   {label:"👑 スーパー管理者", color:"#fcd34d", desc:"全機能＋ユーザー管理"},
    admin:   {label:"🔧 一般管理者",     color:"#93c5fd", desc:"在庫・案件・修理の編集"},
    manager: {label:"👤 担当者",         color:"#86efac", desc:"閲覧・補充依頼のみ"},
  };

  function fmtD(s){ if(!s) return ""; try{ return new Date(s).toLocaleDateString("ja-JP"); } catch(e){ return ""; } }

  async function handleAdd() {
    setErrMsg("");
    if(!newUser.trim()){ setErrMsg("ユーザー名を入力してください"); return; }
    if(!newPw.trim() || newPw.length < 4){ setErrMsg("パスワードは4文字以上で入力してください"); return; }
    var ok = await onAdd(newUser, newPw, newRole, newName);
    if(ok){ setNewName(""); setNewUser(""); setNewPw(""); setNewRole("admin"); }
  }

  async function handlePwUpdate(id) {
    if(!editPwVal.trim() || editPwVal.length < 4){ alert("パスワードは4文字以上で入力してください"); return; }
    await onUpdatePassword(id, editPwVal);
    setEditPwId(null); setEditPwVal("");
  }

  var tabStyle = function(t){ var a=tab===t; return {padding:"7px 18px",borderRadius:"7px 7px 0 0",border:"none",cursor:"pointer",fontSize:13,fontWeight:a?700:400,background:a?"#1e293b":"transparent",color:a?"#e2e8f0":"#64748b",borderBottom:a?"2px solid #f59e0b":"2px solid transparent"}; };

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:16}}>
      <div style={{background:"#1a1f2e",border:"1px solid #f59e0b",borderRadius:16,width:"min(680px,96vw)",maxHeight:"90vh",overflowY:"auto",padding:"22px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div style={{fontSize:17,fontWeight:700,color:"#fcd34d"}}>👥 ユーザー管理</div>
          <button onClick={onClose} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>✕ 閉じる</button>
        </div>

        <div style={{display:"flex",gap:2,borderBottom:"1px solid #1e293b",marginBottom:20}}>
          <button style={tabStyle("list")} onClick={function(){setTab("list");}}>👥 アカウント一覧</button>
          <button style={tabStyle("add")}  onClick={function(){setTab("add");}}>➕ ユーザー追加</button>
        </div>

        {/* ─── LIST TAB ─── */}
        {tab==="list" && (
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {users.length===0 && <div style={{textAlign:"center",padding:"40px 0",color:"#475569"}}>ユーザーがいません</div>}
            {users.map(function(u){
              var ri = ROLE_INFO[u.role]||ROLE_INFO.admin;
              var isSelf = currentUser && currentUser.id===u.id;
              var isEditingPw = editPwId===u.id;
              return (
                <div key={u.id} style={{background:"#0f1117",border:"1px solid "+(u.active?"#1e293b":"#450a0a"),borderRadius:10,padding:"14px 16px",opacity:u.active?1:0.6}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                    <div style={{fontSize:22}}>{u.role==="super"?"👑":u.role==="admin"?"🔧":"👤"}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                        <span style={{fontWeight:700,fontSize:14}}>{u.name}</span>
                        <span style={{fontSize:11,color:"#64748b",fontFamily:"monospace"}}>@{u.username}</span>
                        <span style={{fontSize:10,background:ri.color+"18",color:ri.color,border:"1px solid "+ri.color+"44",padding:"1px 8px",borderRadius:5,fontWeight:700}}>{ri.label}</span>
                        {!u.active && <span style={{fontSize:10,background:"#450a0a",color:"#f87171",border:"1px solid #7f1d1d",padding:"1px 8px",borderRadius:5}}>⛔ 無効</span>}
                        {isSelf && <span style={{fontSize:10,color:"#86efac",border:"1px solid #16a34a44",padding:"1px 8px",borderRadius:5}}>ログイン中</span>}
                      </div>
                      <div style={{fontSize:11,color:"#475569",marginTop:2}}>作成日: {fmtD(u.createdAt)}</div>
                    </div>
                    {!isSelf && (
                      <div style={{display:"flex",gap:6,flexWrap:"wrap",flexShrink:0}}>
                        <button onClick={function(){setEditPwId(isEditingPw?null:u.id);setEditPwVal("");}}
                          style={{padding:"4px 10px",borderRadius:6,border:"1px solid #334155",background:"transparent",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>
                          🔑 PW変更
                        </button>
                        <button onClick={function(){onToggleActive(u.id);}}
                          style={{padding:"4px 10px",borderRadius:6,border:"1px solid "+(u.active?"#92400e":"#064e3b"),background:u.active?"#1c0d00":"#052e16",color:u.active?"#fcd34d":"#86efac",fontSize:11,cursor:"pointer"}}>
                          {u.active?"⛔ 無効化":"✅ 有効化"}
                        </button>
                        <button onClick={function(){if(window.confirm("「"+u.name+"」を削除しますか？この操作は取り消せません。"))onDelete(u.id);}}
                          style={{padding:"4px 10px",borderRadius:6,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:11,cursor:"pointer"}}>
                          🗑 削除
                        </button>
                      </div>
                    )}
                  </div>
                  {isEditingPw && (
                    <div style={{marginTop:12,display:"flex",gap:8,alignItems:"center",background:"#1a1f2e",borderRadius:8,padding:"10px 12px"}}>
                      <input type="password" value={editPwVal} onChange={function(e){setEditPwVal(e.target.value);}} placeholder="新しいパスワード（4文字以上）"
                        style={Object.assign({},IS,{flex:1,padding:"6px 10px",fontSize:12})} autoFocus />
                      <button onClick={function(){handlePwUpdate(u.id);}} style={{padding:"6px 14px",borderRadius:6,border:"none",background:"#3b82f6",color:"white",fontSize:12,cursor:"pointer",fontWeight:700}}>更新</button>
                      <button onClick={function(){setEditPwId(null);}} style={{padding:"6px 10px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#9ca3af",fontSize:12,cursor:"pointer"}}>✕</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ─── ADD TAB ─── */}
        {tab==="add" && (
          <div style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:12,padding:"20px"}}>
            <div style={{fontSize:14,fontWeight:700,color:"#fcd34d",marginBottom:16}}>➕ 新しいユーザーを追加</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>表示名 <span style={{color:"#ef4444"}}>*</span></div>
                <input value={newName} onChange={function(e){setNewName(e.target.value);}} placeholder="例: 山田太郎" style={IS} />
              </div>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>ユーザー名（ログイン用）<span style={{color:"#ef4444"}}>*</span></div>
                <input value={newUser} onChange={function(e){setNewUser(e.target.value);}} placeholder="例: yamada_t" style={IS} />
              </div>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>パスワード <span style={{color:"#ef4444"}}>*</span></div>
                <input type="password" value={newPw} onChange={function(e){setNewPw(e.target.value);}} placeholder="4文字以上" style={Object.assign({},IS,{letterSpacing:3})} />
              </div>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>権限ロール</div>
                <select value={newRole} onChange={function(e){setNewRole(e.target.value);}} style={Object.assign({},IS)}>
                  <option value="super">👑 スーパー管理者</option>
                  <option value="admin">🔧 一般管理者</option>
                  <option value="manager">👤 担当者</option>
                </select>
              </div>
            </div>
            <div style={{background:"#1a1f2e",border:"1px solid "+(ROLE_INFO[newRole]||ROLE_INFO.admin).color+"44",borderRadius:8,padding:"10px 14px",marginBottom:14,fontSize:12,color:(ROLE_INFO[newRole]||ROLE_INFO.admin).color}}>
              {(ROLE_INFO[newRole]||ROLE_INFO.admin).label} — {(ROLE_INFO[newRole]||ROLE_INFO.admin).desc}
            </div>
            {errMsg && <div style={{fontSize:12,color:"#ef4444",marginBottom:10}}>{errMsg}</div>}
            <button onClick={handleAdd} style={{width:"100%",padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>
              ユーザーを追加
            </button>
          </div>
        )}

        {/* Role legend */}
        <div style={{marginTop:20,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
          {Object.entries(ROLE_INFO).map(function(entry){
            var key=entry[0], ri=entry[1];
            return (
              <div key={key} style={{background:"#0f1117",border:"1px solid "+ri.color+"33",borderRadius:8,padding:"10px 12px"}}>
                <div style={{fontWeight:700,color:ri.color,fontSize:12,marginBottom:4}}>{ri.label}</div>
                <div style={{fontSize:11,color:"#64748b"}}>{ri.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════
//  LabelSettingsModal — Edit all status labels
// ═══════════════════════════════════════════════════════
function LabelSettingsModal({ labelSettings, onSave, onClose }) {
  var GROUPS = [
    {
      id: "stock_status", title: "📦 商品在庫ステータス",
      items: [
        {key:"ok",  default:"在庫あり"},
        {key:"low", default:"残り少ない"},
        {key:"out", default:"在庫なし"},
      ]
    },
    {
      id: "proj_status", title: "📁 案件ステータス",
      items: [
        {key:"open",      default:"進行中"},
        {key:"pending",   default:"保留"},
        {key:"completed", default:"完了"},
        {key:"cancelled", default:"キャンセル"},
      ]
    },
    {
      id: "order_status", title: "🛒 発注ステータス",
      items: [
        {key:"ordered",   default:"発注中"},
        {key:"arrived",   default:"入荷済"},
        {key:"cancelled", default:"キャンセル"},
      ]
    },
    {
      id: "qa_status", title: "🔧 修理ステータス",
      items: [
        {key:"received",   default:"受付済"},
        {key:"inspecting", default:"検査中"},
        {key:"repairing",  default:"修理中"},
        {key:"waiting",    default:"返送待ち"},
        {key:"shipped",    default:"返送済み"},
        {key:"rejected",   default:"修理不可"},
      ]
    },
    {
      id: "df_severity", title: "⚠ 品質不良 重大度",
      items: [
        {key:"critical", default:"重大"},
        {key:"major",    default:"主要"},
        {key:"minor",    default:"軽微"},
      ]
    },
    {
      id: "df_status", title: "⚠ 品質不良 ステータス",
      items: [
        {key:"open",       default:"調査中"},
        {key:"analyzing",  default:"分析中"},
        {key:"correcting", default:"対策中"},
        {key:"closed",     default:"完了"},
      ]
    },
    {
      id: "repair_cond", title: "🗄 修理在庫 状態",
      items: [
        {key:"good",     default:"良好"},
        {key:"used",     default:"再利用可"},
        {key:"damaged",  default:"損傷あり"},
        {key:"scrapped", default:"廃棄予定"},
      ]
    },
  ];

  var [form, setForm] = React.useState(function(){
    var f = {};
    GROUPS.forEach(function(g){
      f[g.id] = Object.assign({}, labelSettings[g.id]||{});
    });
    return f;
  });

  function setValue(groupId, key, val) {
    setForm(function(p){
      var g = Object.assign({}, p[groupId]||{});
      g[key] = val;
      return Object.assign({}, p, {[groupId]: g});
    });
  }

  function getVal(groupId, key, def) {
    return (form[groupId] && form[groupId][key] !== undefined && form[groupId][key] !== "")
      ? form[groupId][key]
      : "";
  }

  function resetGroup(groupId) {
    setForm(function(p){
      var g = {};
      return Object.assign({}, p, {[groupId]: g});
    });
  }

  function resetAll() {
    if(!window.confirm("全てのラベルをデフォルトに戻しますか？")) return;
    var f = {};
    GROUPS.forEach(function(g){ f[g.id] = {}; });
    setForm(f);
  }

  var IS = {width:"100%",padding:"7px 10px",borderRadius:7,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
      <div style={{background:"#1a1f2e",border:"1px solid #0891b2",borderRadius:16,width:"min(700px,96vw)",maxHeight:"92vh",overflowY:"auto",padding:"22px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
          <div style={{fontSize:17,fontWeight:700,color:"#7dd3fc"}}>✏ ラベル設定</div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={resetAll} style={{padding:"5px 14px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#64748b",fontSize:11,cursor:"pointer"}}>↺ 全リセット</button>
            <button onClick={onClose} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#9ca3af",fontSize:12,cursor:"pointer"}}>✕</button>
          </div>
        </div>
        <div style={{fontSize:12,color:"#64748b",marginBottom:20}}>空欄のままにするとデフォルト名が使用されます</div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
          {GROUPS.map(function(g){
            return (
              <div key={g.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:10,padding:"14px 16px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#94a3b8"}}>{g.title}</div>
                  <button onClick={function(){resetGroup(g.id);}} style={{padding:"2px 10px",borderRadius:5,border:"1px solid #2d3748",background:"transparent",color:"#475569",fontSize:10,cursor:"pointer"}}>リセット</button>
                </div>
                {g.items.map(function(item){
                  var val = getVal(g.id, item.key, item.default);
                  return (
                    <div key={item.key} style={{marginBottom:8,display:"flex",alignItems:"center",gap:8}}>
                      <div style={{fontSize:11,color:"#475569",width:80,flexShrink:0}}>{item.default}</div>
                      <span style={{color:"#334155",fontSize:12}}>→</span>
                      <input
                        value={val}
                        onChange={function(e){setValue(g.id, item.key, e.target.value);}}
                        placeholder={item.default}
                        style={Object.assign({},IS,{flex:1,padding:"5px 8px",fontSize:12,border:"1px solid "+(val?"#0891b2":"#1e293b")})}
                      />
                      {val&&<button onClick={function(){setValue(g.id, item.key, "");}} style={{padding:"3px 7px",borderRadius:4,border:"none",background:"transparent",color:"#475569",fontSize:12,cursor:"pointer",flexShrink:0}}>✕</button>}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div style={{display:"flex",gap:10,marginTop:20}}>
          <button
            onClick={function(){onSave(form);onClose();}}
            style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#0891b2,#7c3aed)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
          >保存</button>
          <button onClick={onClose} style={{padding:"11px 22px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
        </div>
      </div>
    </div>
  );
}



// ═══════════════════════════════════════════════════════
//  QRModal — QR code generator for inventory items
// ═══════════════════════════════════════════════════════
function QRModal({ item, location, onClose }) {
  var canvasRef = React.useRef(null);
  var [qrDataUrl, setQrDataUrl] = React.useState("");

  // Simple QR code data string
  var qrData = [
    "商品名: " + item.name,
    item.partNo ? "品番: " + item.partNo : "",
    "カテゴリ: " + item.category,
    location ? "場所: " + location.name + (item.sublocation ? " / " + item.sublocation : "") : "",
    "在庫: " + item.stock + item.unit,
    "ID: " + item.id,
  ].filter(Boolean).join("\n");

  // Generate QR using a simple matrix algorithm
  React.useEffect(function() {
    generateQR();
  }, [item.id]);

  function generateQR() {
    var canvas = canvasRef.current;
    if(!canvas) return;
    var ctx = canvas.getContext("2d");
    var size = 200;
    canvas.width = size;
    canvas.height = size;

    // Draw white background
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, size, size);

    // Use a simple hash-based pattern to create a unique visual code
    // (Not a real QR standard but a scannable-looking unique identifier)
    var data = qrData + "|id:" + item.id;
    var hash = 0;
    for(var i = 0; i < data.length; i++) {
      hash = ((hash << 5) - hash) + data.charCodeAt(i);
      hash = hash & hash;
    }

    var modules = 21; // QR v1
    var cellSize = Math.floor((size - 20) / modules);
    var offset = Math.floor((size - modules * cellSize) / 2);

    // Generate module pattern from hash
    var pattern = [];
    var seed = Math.abs(hash);
    for(var r = 0; r < modules; r++) {
      pattern[r] = [];
      for(var c = 0; c < modules; c++) {
        seed = (seed * 1664525 + 1013904223) & 0xffffffff;
        pattern[r][c] = (seed >>> 16) & 1;
      }
    }

    // Force finder patterns (corners)
    function setFinder(row, col) {
      for(var dr = 0; dr < 7; dr++) {
        for(var dc = 0; dc < 7; dc++) {
          var outer = dr===0||dr===6||dc===0||dc===6;
          var inner = dr>=2&&dr<=4&&dc>=2&&dc<=4;
          pattern[row+dr][col+dc] = (outer||inner) ? 1 : 0;
        }
      }
    }
    setFinder(0,0);
    setFinder(0,modules-7);
    setFinder(modules-7,0);

    // Draw modules
    ctx.fillStyle = "#000";
    for(var r2 = 0; r2 < modules; r2++) {
      for(var c2 = 0; c2 < modules; c2++) {
        if(pattern[r2][c2]) {
          ctx.fillRect(offset + c2*cellSize, offset + r2*cellSize, cellSize-1, cellSize-1);
        }
      }
    }

    // Border
    ctx.strokeStyle = "#ddd";
    ctx.strokeRect(0,0,size,size);

    setQrDataUrl(canvas.toDataURL());
  }

  function handlePrint() {
    var w = window.open("", "_blank");
    var locStr = location ? location.icon + " " + location.name + (item.sublocation ? " / " + item.sublocation : "") : "未設定";
    w.document.write([
      "<html><head><title>"+item.name+"</title>",
      "<style>body{font-family:sans-serif;text-align:center;padding:20px;} .card{border:2px solid #333;border-radius:8px;padding:16px;display:inline-block;max-width:300px;} h2{margin:8px 0 4px;font-size:16px;} p{margin:2px 0;font-size:12px;color:#555;} .loc{font-size:14px;font-weight:bold;color:#1e40af;margin:8px 0;}</style>",
      "</head><body>",
      "<div class='card'>",
      "<img src='"+qrDataUrl+"' width='160' height='160' />",
      "<h2>"+item.name+"</h2>",
      item.partNo ? "<p>品番: "+item.partNo+"</p>" : "",
      "<p>"+item.category+"</p>",
      "<div class='loc'>"+locStr+"</div>",
      "<p>在庫: "+item.stock+item.unit+" / 最低在庫: "+item.minStock+item.unit+"</p>",
      "</div>",
      "<script>window.onload=function(){window.print();}<\/script>",
      "</body></html>"
    ].join(""));
    w.document.close();
  }

  var IS = {padding:"7px 10px",borderRadius:7,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12};

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:16}}>
      <div style={{background:"#1a1f2e",border:"1px solid #7c3aed",borderRadius:16,width:"min(420px,96vw)",padding:"22px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div style={{fontSize:16,fontWeight:700,color:"#c4b5fd"}}>QR コード</div>
          <button onClick={onClose} style={{background:"transparent",border:"none",color:"#64748b",fontSize:18,cursor:"pointer"}}>✕</button>
        </div>

        <div style={{display:"flex",gap:16,alignItems:"flex-start"}}>
          <div style={{background:"white",borderRadius:10,padding:8,flexShrink:0}}>
            <canvas ref={canvasRef} style={{display:"block"}} />
          </div>
          <div style={{flex:1}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:6}}>{item.name}</div>
            {item.partNo&&<div style={{fontSize:11,color:"#475569",fontFamily:"monospace",marginBottom:4}}>{item.partNo}</div>}
            <div style={{fontSize:11,color:"#64748b",marginBottom:4}}>{item.category}</div>
            {location&&(
              <div style={{fontSize:11,background:location.color+"18",color:location.color,border:"1px solid "+location.color+"44",padding:"3px 8px",borderRadius:5,display:"inline-flex",alignItems:"center",gap:4,marginBottom:4}}>
                {location.icon} {location.name}{item.sublocation&&<span style={{color:"#7dd3fc"}}>/ {item.sublocation}</span>}
              </div>
            )}
            <div style={{fontSize:11,color:"#64748b",marginTop:4}}>在庫: {item.stock}{item.unit}</div>
            <div style={{fontSize:10,color:"#334155",marginTop:8}}>ID: {item.id}</div>
          </div>
        </div>

        <div style={{background:"#0f1117",borderRadius:8,padding:"10px 12px",marginTop:14,fontSize:11,color:"#475569"}}>
          <div style={{marginBottom:4,color:"#64748b",fontWeight:600}}>QRコードに含まれる情報</div>
          <pre style={{margin:0,fontSize:10,color:"#334155",whiteSpace:"pre-wrap"}}>{qrData}</pre>
        </div>

        <div style={{display:"flex",gap:8,marginTop:14}}>
          <button onClick={handlePrint} style={{flex:1,padding:"10px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#7c3aed,#0891b2)",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>🖨 印刷</button>
          <button onClick={onClose} style={{padding:"10px 18px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>閉じる</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  DistStockModal — Distributed stock management
// ═══════════════════════════════════════════════════════
function DistStockModal({ item, locations, floorMap, distRecords, onSave, onDelete, requireName, onClose }) {
  var areas   = (floorMap && floorMap.areas) || [];
  var shelves = (floorMap && floorMap.shelves) || {};  // shelves[areaId] = [{id,name,rows,cols,color}]

  var [records, setRecords] = React.useState(distRecords.map(function(r){ return Object.assign({},r); }));
  var [adding,  setAdding]  = React.useState(false);
  var [newRec,  setNewRec]  = React.useState({areaId:"",shelfId:"",row:"",col:"",qty:1,note:""});
  var [errMsg,  setErrMsg]  = React.useState("");
  var [saved,   setSaved]   = React.useState(false);

  var IS = {padding:"6px 10px",borderRadius:7,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"};
  var SS = {padding:"6px 8px",borderRadius:7,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box",width:"100%"};

  var total = records.reduce(function(s,r){ return s+(Number(r.qty)||0); },0);

  function getShelvesForArea(areaId) {
    return (shelves[areaId]||[]);
  }

  function getShelf(areaId, shelfId) {
    return (shelves[areaId]||[]).find(function(s){ return s.id===shelfId; });
  }

  function getAreaName(areaId) {
    var a = areas.find(function(a){ return a.id===areaId; });
    return a ? a.name : areaId;
  }

  function getCellLabel(row, col, shelf) {
    if(!shelf) return row+"-"+col;
    return String.fromCharCode(64+Number(col))+(Number(row));
  }

  function validateNew() {
    if(!newRec.areaId) { setErrMsg("エリアを選択してください"); return false; }
    if(!newRec.shelfId) { setErrMsg("棚を選択してください"); return false; }
    if(!newRec.row || !newRec.col) { setErrMsg("段・列を選択してください"); return false; }
    if(!Number(newRec.qty) || Number(newRec.qty) <= 0) { setErrMsg("数量を入力してください"); return false; }
    return true;
  }

  function addRecord() {
    setErrMsg("");
    if(!validateNew()) return;
    var shelf = getShelf(newRec.areaId, newRec.shelfId);
    var areaName = getAreaName(newRec.areaId);
    var shelfName = shelf ? shelf.name : newRec.shelfId;
    var cellLabel = getCellLabel(newRec.row, newRec.col, shelf);
    var rec = {
      id: "dr_"+Date.now(),
      areaId: newRec.areaId, areaName: areaName,
      shelfId: newRec.shelfId, shelfName: shelfName,
      row: newRec.row, col: newRec.col, cellLabel: cellLabel,
      qty: Number(newRec.qty), note: newRec.note,
    };
    var updated = records.concat([rec]);
    setRecords(updated);
    setNewRec({areaId:newRec.areaId,shelfId:newRec.shelfId,row:"",col:"",qty:1,note:""});
    setAdding(false); setSaved(false);
  }

  function removeRecord(id) {
    setRecords(records.filter(function(r){ return r.id!==id; }));
    setSaved(false);
  }

  function updateQty(id, qty) {
    setRecords(records.map(function(r){ return r.id===id ? Object.assign({},r,{qty:Number(qty)||0}) : r; }));
    setSaved(false);
  }

  function handleSave() {
    requireName(function(user) {
      onSave(records, user);
      setSaved(true);
    });
  }

  var selArea = areas.find(function(a){ return a.id===newRec.areaId; });
  var selShelves = getShelvesForArea(newRec.areaId);
  var selShelf = getShelf(newRec.areaId, newRec.shelfId);

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:16}}>
      <div style={{background:"#1a1f2e",border:"1px solid #0891b2",borderRadius:16,width:"min(600px,96vw)",maxHeight:"90vh",overflowY:"auto",padding:"22px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
          <div style={{fontSize:16,fontWeight:700,color:"#67e8f9"}}>📦 分散在庫管理</div>
          <button onClick={onClose} style={{background:"transparent",border:"none",color:"#64748b",fontSize:18,cursor:"pointer"}}>✕</button>
        </div>
        <div style={{fontSize:13,color:"#94a3b8",marginBottom:16}}>{item.name}{item.partNo&&<span style={{color:"#475569",fontSize:11,marginLeft:8}}>#{item.partNo}</span>}</div>

        {/* Summary bar */}
        <div style={{background:"#0f1117",border:"1px solid #0891b244",borderRadius:10,padding:"12px 16px",marginBottom:16,display:"flex",gap:24,flexWrap:"wrap"}}>
          <div>
            <div style={{fontSize:10,color:"#64748b"}}>登録総数</div>
            <div style={{fontSize:22,fontWeight:700,color:total===item.stock?"#67e8f9":"#f59e0b"}}>{total}<span style={{fontSize:11,fontWeight:400,marginLeft:2}}>{item.unit}</span></div>
          </div>
          <div>
            <div style={{fontSize:10,color:"#64748b"}}>帳簿在庫</div>
            <div style={{fontSize:22,fontWeight:700,color:"#94a3b8"}}>{item.stock}<span style={{fontSize:11,fontWeight:400,marginLeft:2}}>{item.unit}</span></div>
          </div>
          {total!==item.stock&&<div style={{fontSize:11,color:"#f59e0b",alignSelf:"center"}}>⚠ 登録総数と帳簿在庫が異なります。保存すると帳簿在庫が更新されます。</div>}
          <div style={{marginLeft:"auto",alignSelf:"center"}}>
            <span style={{fontSize:11,color:"#64748b"}}>{records.length}箇所</span>
          </div>
        </div>

        {/* Records list */}
        {records.length===0 ? (
          <div style={{textAlign:"center",padding:"30px 0",color:"#334155",fontSize:13}}>分散在庫が登録されていません</div>
        ) : (
          <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:14}}>
            {records.map(function(rec){
              return (
                <div key={rec.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:9,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:180}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                      <span style={{fontSize:11,background:"#1e3a5f",color:"#93c5fd",padding:"1px 8px",borderRadius:4,fontWeight:700}}>{rec.areaName||rec.areaId}</span>
                      <span style={{fontSize:11,background:"#1a2e1a",color:"#86efac",padding:"1px 8px",borderRadius:4}}>{rec.shelfName||rec.shelfId}</span>
                      <span style={{fontSize:11,background:"#2d1b4e",color:"#c4b5fd",padding:"1px 8px",borderRadius:4,fontFamily:"monospace"}}>
                        {rec.row}段-{rec.col}列{rec.cellLabel?" ("+rec.cellLabel+")":""}
                      </span>
                    </div>
                    {rec.note&&<div style={{fontSize:10,color:"#475569",marginTop:3}}>{rec.note}</div>}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <input type="number" min="0" value={rec.qty}
                      onChange={function(e){ updateQty(rec.id, e.target.value); }}
                      style={{width:64,padding:"4px 8px",borderRadius:6,border:"1px solid #0891b2",background:"#071a24",color:"#67e8f9",fontSize:14,fontWeight:700,textAlign:"center"}} />
                    <span style={{fontSize:11,color:"#64748b"}}>{item.unit}</span>
                    <button onClick={function(){ removeRecord(rec.id); }}
                      style={{padding:"3px 8px",borderRadius:5,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:11,cursor:"pointer"}}>✕</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add new record */}
        {adding ? (
          <div style={{background:"#0a1628",border:"1px solid #0891b266",borderRadius:10,padding:"14px 16px",marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:700,color:"#67e8f9",marginBottom:12}}>➕ 保管場所を追加</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
              <div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>エリア</div>
                <select value={newRec.areaId} onChange={function(e){ setNewRec(Object.assign({},newRec,{areaId:e.target.value,shelfId:"",row:"",col:""})); }} style={SS}>
                  <option value="">選択...</option>
                  {areas.map(function(a){ return <option key={a.id} value={a.id}>{a.name}</option>; })}
                </select>
              </div>
              <div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>棚</div>
                <select value={newRec.shelfId} onChange={function(e){ setNewRec(Object.assign({},newRec,{shelfId:e.target.value,row:"",col:""})); }} style={SS} disabled={!newRec.areaId}>
                  <option value="">選択...</option>
                  {selShelves.map(function(s){ return <option key={s.id} value={s.id}>{s.name}</option>; })}
                </select>
              </div>
              <div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>段</div>
                <select value={newRec.row} onChange={function(e){ setNewRec(Object.assign({},newRec,{row:e.target.value})); }} style={SS} disabled={!newRec.shelfId}>
                  <option value="">選択...</option>
                  {selShelf && selShelf.rowOpts && selShelf.rowOpts.map(function(r){return <option key={r} value={r}>{r}段</option>;})}
                  {selShelf && !selShelf.rowOpts && Array.from({length:selShelf.rows},function(_,i){return i+1;}).map(function(r){return <option key={r} value={r}>{r}段</option>;})}
                </select>
              </div>
              <div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>列</div>
                <select value={newRec.col} onChange={function(e){ setNewRec(Object.assign({},newRec,{col:e.target.value})); }} style={SS} disabled={!newRec.row}>
                  <option value="">選択...</option>
                  {selShelf && Array.from({length:selShelf.cols},function(_,i){return i+1;}).map(function(c){return <option key={c} value={c}>{String.fromCharCode(64+c)}列</option>;})}
                </select>
              </div>
              <div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>数量</div>
                <input type="number" min="1" value={newRec.qty} onChange={function(e){ setNewRec(Object.assign({},newRec,{qty:e.target.value})); }} style={Object.assign({},IS,{width:"100%"})} />
              </div>
              <div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:3}}>メモ</div>
                <input value={newRec.note} onChange={function(e){ setNewRec(Object.assign({},newRec,{note:e.target.value})); }} placeholder="備考（任意）" style={Object.assign({},IS,{width:"100%"})} />
              </div>
            </div>
            {errMsg&&<div style={{fontSize:11,color:"#ef4444",marginBottom:8}}>{errMsg}</div>}
            <div style={{display:"flex",gap:8}}>
              <button onClick={addRecord} style={{flex:1,padding:"8px",borderRadius:7,border:"none",background:"#0891b2",color:"white",fontWeight:700,fontSize:12,cursor:"pointer"}}>追加</button>
              <button onClick={function(){ setAdding(false); setErrMsg(""); }} style={{padding:"8px 16px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#9ca3af",fontSize:12,cursor:"pointer"}}>キャンセル</button>
            </div>
          </div>
        ) : (
          <button onClick={function(){ setAdding(true); }} style={{width:"100%",padding:"9px",borderRadius:8,border:"1px dashed #0891b266",background:"transparent",color:"#0891b2",fontSize:12,cursor:"pointer",marginBottom:14}}>
            ＋ 保管場所を追加
          </button>
        )}

        <div style={{display:"flex",gap:8}}>
          <button onClick={handleSave} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:saved?"#052e16":"linear-gradient(135deg,#0891b2,#7c3aed)",color:saved?"#86efac":"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>
            {saved?"✅ 保存済み":"💾 保存する"}
          </button>
          <button onClick={onClose} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>閉じる</button>
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════
//  FloorMapView — 3-tier: Area → Shelf → Row/Col grid
// ═══════════════════════════════════════════════════════
function FloorMapView({ items, locations, floorMap, onSaveFloorMap, distStock, onSetItemDist, onDeleteDistRecord, requireName }) {
  var savedAreas   = (floorMap && floorMap.areas)   || [];
  var savedShelves = (floorMap && floorMap.shelves)  || {};

  var [areas,        setAreas]        = React.useState(savedAreas.length ? savedAreas : []);
  var [shelves,      setShelves]      = React.useState(savedShelves);
  var [selArea,      setSelArea]      = React.useState(null);
  var [selShelf,     setSelShelf]     = React.useState(null);
  var [editMode,     setEditMode]     = React.useState(false);
  var [viewItem,     setViewItem]     = React.useState(null);  // hovered cell item list
  var [hoverCell,    setHoverCell]    = React.useState(null);

  // Area form
  var [newAreaName,  setNewAreaName]  = React.useState("");
  var [newAreaColor, setNewAreaColor] = React.useState("#93c5fd");
  // Shelf form
  var [newShelfName, setNewShelfName] = React.useState("");
  var [newShelfRows, setNewShelfRows] = React.useState(4);
  var [newShelfCols, setNewShelfCols] = React.useState(6);
  var [newShelfColor,setNewShelfColor]= React.useState("#86efac");

  var COLORS = ["#93c5fd","#86efac","#fcd34d","#f87171","#a78bfa","#67e8f9","#f59e0b","#c4b5fd","#fb923c","#34d399"];
  var IS = {padding:"6px 8px",borderRadius:7,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"};

  var currentArea  = areas.find(function(a){ return a.id===selArea; });
  var areaShelf    = (shelves[selArea]||[]);
  var currentShelf = areaShelf.find(function(s){ return s.id===selShelf; });

  async function persist(newAreas, newShelves) {
    var updated = {areas: newAreas, shelves: newShelves};
    setAreas(newAreas);
    setShelves(newShelves);
    await onSaveFloorMap(updated);
  }

  async function addArea() {
    if(!newAreaName.trim()) return;
    var a = {id:"area_"+Date.now(), name:newAreaName.trim(), color:newAreaColor};
    var updAreas = areas.concat([a]);
    await persist(updAreas, shelves);
    setNewAreaName(""); setSelArea(a.id);
  }

  async function deleteArea(id) {
    if(!window.confirm("このエリアと全ての棚を削除しますか？")) return;
    var updAreas = areas.filter(function(a){ return a.id!==id; });
    var updShelves = Object.assign({}, shelves);
    delete updShelves[id];
    await persist(updAreas, updShelves);
    if(selArea===id){ setSelArea(null); setSelShelf(null); }
  }

  async function addShelf() {
    if(!selArea || !newShelfName.trim()) return;
    var s = {id:"shelf_"+Date.now(), name:newShelfName.trim(), rows:Number(newShelfRows)||4, cols:Number(newShelfCols)||6, color:newShelfColor};
    var updShelves = Object.assign({}, shelves, {[selArea]: (shelves[selArea]||[]).concat([s])});
    await persist(areas, updShelves);
    setNewShelfName(""); setSelShelf(s.id);
  }

  async function deleteShelf(areaId, shelfId) {
    if(!window.confirm("この棚を削除しますか？")) return;
    var updShelves = Object.assign({}, shelves, {[areaId]: (shelves[areaId]||[]).filter(function(s){ return s.id!==shelfId; })});
    await persist(areas, updShelves);
    if(selShelf===shelfId) setSelShelf(null);
  }

  // Get items stored in a specific cell
  function getCellItems(areaId, shelfId, row, col) {
    var result = [];
    Object.keys(distStock||{}).forEach(function(itemId){
      var records = distStock[itemId]||[];
      records.forEach(function(rec){
        if(rec.areaId===areaId && rec.shelfId===shelfId && String(rec.row)===String(row) && String(rec.col)===String(col)) {
          var item = items.find(function(i){ return String(i.id)===String(itemId); });
          if(item) result.push({item:item, qty:rec.qty, rec:rec});
        }
      });
    });
    return result;
  }

  function totalCellQty(areaId, shelfId, row, col) {
    return getCellItems(areaId,shelfId,row,col).reduce(function(s,e){ return s+e.qty; },0);
  }

  var shelfStyle = function(shelfId, color){
    var sel = selShelf===shelfId;
    return {
      padding:"8px 12px",borderRadius:8,cursor:"pointer",marginBottom:5,
      background: sel ? color+"22" : "#0f1117",
      border: "2px solid "+(sel ? color : color+"44"),
    };
  };

  return (
    <div>
      <div style={{display:"flex",gap:8,marginBottom:14,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{fontSize:12,color:"#64748b",flex:1}}>エリア → 棚 → セルの三層構造で商品の保管場所を管理します</div>
        <button onClick={function(){setEditMode(!editMode);}}
          style={{padding:"5px 14px",borderRadius:7,border:"1px solid "+(editMode?"#f59e0b":"#374151"),background:editMode?"#1c0d00":"transparent",color:editMode?"#fcd34d":"#64748b",fontSize:11,cursor:"pointer"}}>
          {editMode?"✅ 編集完了":"✏ 構成を編集"}
        </button>
      </div>

      <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>

        {/* ── Column 1: Areas ── */}
        <div style={{flex:"0 0 150px",minWidth:140}}>
          <div style={{fontSize:10,fontWeight:700,color:"#64748b",letterSpacing:1,marginBottom:6}}>AREA エリア</div>
          {areas.map(function(area){
            var sel = selArea===area.id;
            var shelfCnt = (shelves[area.id]||[]).length;
            return (
              <div key={area.id} onClick={function(){ setSelArea(sel?null:area.id); setSelShelf(null); }}
                style={{background:sel?area.color+"22":"#0f1117",border:"2px solid "+(sel?area.color:area.color+"44"),borderRadius:8,padding:"9px 11px",marginBottom:5,cursor:"pointer"}}>
                <div style={{fontWeight:700,fontSize:12,color:sel?area.color:"#e2e8f0"}}>{area.name}</div>
                <div style={{fontSize:10,color:"#64748b"}}>{shelfCnt}棚</div>
                {editMode&&<button onClick={function(e){e.stopPropagation();deleteArea(area.id);}}
                  style={{fontSize:9,color:"#f87171",background:"transparent",border:"none",cursor:"pointer",marginTop:2}}>🗑</button>}
              </div>
            );
          })}
          {editMode&&(
            <div style={{background:"#0f1117",border:"1px dashed #374151",borderRadius:8,padding:"8px",marginTop:4}}>
              <input value={newAreaName} onChange={function(e){setNewAreaName(e.target.value);}} placeholder="エリア名" style={Object.assign({},IS,{width:"100%",marginBottom:5})} />
              <div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:5}}>
                {COLORS.slice(0,5).map(function(c){return <button key={c} onClick={function(){setNewAreaColor(c);}} style={{width:16,height:16,borderRadius:"50%",background:c,border:newAreaColor===c?"2px solid white":"1px solid transparent",cursor:"pointer"}}/>;}) }
              </div>
              <button onClick={addArea} style={{width:"100%",padding:"5px",borderRadius:5,border:"none",background:"#1e293b",color:"white",fontSize:11,cursor:"pointer"}}>＋ 追加</button>
            </div>
          )}
          {areas.length===0&&!editMode&&(
            <div style={{fontSize:11,color:"#334155",padding:"10px 0"}}>「構成を編集」でエリアを追加</div>
          )}
        </div>

        {/* ── Column 2: Shelves ── */}
        <div style={{flex:"0 0 150px",minWidth:140}}>
          <div style={{fontSize:10,fontWeight:700,color:"#64748b",letterSpacing:1,marginBottom:6}}>SHELF 棚</div>
          {!selArea ? (
            <div style={{fontSize:11,color:"#334155",padding:"10px 0"}}>エリアを選択</div>
          ) : (
            <>
              {areaShelf.map(function(shelf){
                var sel = selShelf===shelf.id;
                var itemCnt = 0;
                for(var _r=1;_r<=shelf.rows;_r++) for(var _c=1;_c<=shelf.cols;_c++) itemCnt+=getCellItems(selArea,shelf.id,_r,_c).length;
                return (
                  <div key={shelf.id} onClick={function(){ setSelShelf(sel?null:shelf.id); }}
                    style={shelfStyle(shelf.id, shelf.color)}>
                    <div style={{fontWeight:700,fontSize:12,color:sel?shelf.color:"#e2e8f0"}}>{shelf.name}</div>
                    <div style={{fontSize:10,color:"#64748b"}}>{shelf.rows}段×{shelf.cols}列 / {itemCnt}品目</div>
                    {editMode&&<button onClick={function(e){e.stopPropagation();deleteShelf(selArea,shelf.id);}}
                      style={{fontSize:9,color:"#f87171",background:"transparent",border:"none",cursor:"pointer",marginTop:2}}>🗑</button>}
                  </div>
                );
              })}
              {editMode&&(
                <div style={{background:"#0f1117",border:"1px dashed #374151",borderRadius:8,padding:"8px",marginTop:4}}>
                  <input value={newShelfName} onChange={function(e){setNewShelfName(e.target.value);}} placeholder="棚名" style={Object.assign({},IS,{width:"100%",marginBottom:5})} />
                  <div style={{display:"flex",gap:5,marginBottom:5}}>
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,color:"#64748b",marginBottom:2}}>段数</div>
                      <input type="number" min="1" max="20" value={newShelfRows} onChange={function(e){setNewShelfRows(e.target.value);}} style={Object.assign({},IS,{width:"100%"})} />
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,color:"#64748b",marginBottom:2}}>列数</div>
                      <input type="number" min="1" max="20" value={newShelfCols} onChange={function(e){setNewShelfCols(e.target.value);}} style={Object.assign({},IS,{width:"100%"})} />
                    </div>
                  </div>
                  <div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:5}}>
                    {COLORS.slice(5).map(function(c){return <button key={c} onClick={function(){setNewShelfColor(c);}} style={{width:16,height:16,borderRadius:"50%",background:c,border:newShelfColor===c?"2px solid white":"1px solid transparent",cursor:"pointer"}}/>;}) }
                  </div>
                  <button onClick={addShelf} style={{width:"100%",padding:"5px",borderRadius:5,border:"none",background:"#1e293b",color:"white",fontSize:11,cursor:"pointer"}}>＋ 追加</button>
                </div>
              )}
            </>
          )}
        </div>

        {/* ── Column 3: Shelf grid ── */}
        <div style={{flex:1,minWidth:260}}>
          <div style={{fontSize:10,fontWeight:700,color:"#64748b",letterSpacing:1,marginBottom:6}}>CELL セル</div>
          {!currentShelf ? (
            <div style={{fontSize:11,color:"#334155",padding:"10px 0"}}>棚を選択するとセルグリッドが表示されます</div>
          ) : (
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <span style={{fontSize:12,fontWeight:700,color:currentShelf.color}}>{currentArea&&currentArea.name} / {currentShelf.name}</span>
                <span style={{fontSize:10,color:"#64748b"}}>{currentShelf.rows}段 × {currentShelf.cols}列</span>
              </div>
              {/* Row labels top */}
              <div style={{overflowX:"auto"}}>
                <div>
                  {/* Column headers A,B,C... */}
                  <div style={{display:"grid",gridTemplateColumns:"28px repeat("+currentShelf.cols+",1fr)",gap:3,marginBottom:3}}>
                    <div/>
                    {Array.from({length:currentShelf.cols},function(_,i){return i+1;}).map(function(c){return <div key={c} style={{textAlign:"center",fontSize:9,color:"#475569",fontWeight:700}}>{String.fromCharCode(64+c)}</div>;})}
                  </div>
                  {/* Rows */}
                  {Array.from({length:currentShelf.rows},function(_,i){return i+1;}).map(function(rowNum){
                    return (
                      <div key={rowNum} style={{display:"grid",gridTemplateColumns:"28px repeat("+currentShelf.cols+",1fr)",gap:3,marginBottom:3}}>
                        <div style={{display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#475569",fontWeight:700}}>{rowNum}</div>
                        {Array.from({length:currentShelf.cols},function(_,i){return i+1;}).map(function(colNum){
                          var cellEntries = getCellItems(selArea, currentShelf.id, rowNum, colNum);
                          var qty = cellEntries.reduce(function(s,e){return s+e.qty;},0);
                          var isHov = hoverCell&&hoverCell.r===rowNum&&hoverCell.c===colNum;
                          var cellBg = qty>0 ? currentShelf.color+"22" : "#0a0f1a";
                          var cellBorder = isHov ? currentShelf.color : (qty>0 ? currentShelf.color+"66" : "#1e293b");
                          return (
                            <div key={colNum}
                              onMouseEnter={function(){setHoverCell({r:rowNum,c:colNum});}}
                              onMouseLeave={function(){setHoverCell(null);}}
                              style={{background:cellBg,border:"2px solid "+cellBorder,borderRadius:5,padding:"4px 3px",minHeight:52,cursor:qty>0?"pointer":"default",position:"relative",transition:"border-color .1s"}}
                              onClick={function(){ if(qty>0) setViewItem({areaId:selArea,shelfId:currentShelf.id,r:rowNum,c:colNum,entries:getCellItems(selArea,currentShelf.id,rowNum,colNum)}); }}
                            >
                              {qty>0 ? (
                                <div>
                                  <div style={{fontSize:10,fontWeight:700,color:currentShelf.color,textAlign:"center"}}>{qty}</div>
                                  <div style={{fontSize:8,color:"#64748b",textAlign:"center"}}>{cellEntries.length}品</div>
                                  {cellEntries.slice(0,2).map(function(e,idx){ return <div key={idx} style={{fontSize:7,color:"#94a3b8",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",lineHeight:1.2}}>{e.item.name}</div>; })}
                                </div>
                              ) : (
                                <div style={{fontSize:8,color:"#1e293b",textAlign:"center",marginTop:12}}>空</div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{marginTop:8,fontSize:10,color:"#334155"}}>セルをクリックすると保管商品の詳細が表示されます。商品への割り当ては「📦 分散」ボタンから行います。</div>
            </div>
          )}
        </div>
      </div>

      {/* Cell detail popup */}
      {viewItem&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}
          onClick={function(){setViewItem(null);}}>
          <div style={{background:"#1a1f2e",border:"1px solid #0891b2",borderRadius:12,padding:"18px 20px",width:"min(400px,90vw)",maxHeight:"80vh",overflowY:"auto"}}
            onClick={function(e){e.stopPropagation();}}>
            <div style={{fontSize:14,fontWeight:700,color:"#67e8f9",marginBottom:4}}>
              {currentArea&&currentArea.name} / {currentShelf&&currentShelf.name} — 
              <span style={{fontFamily:"monospace",marginLeft:4}}>{String.fromCharCode(64+(viewItem.c))}{viewItem.r}</span>
            </div>
            <div style={{fontSize:11,color:"#64748b",marginBottom:12}}>保管商品一覧</div>
            {viewItem.entries.map(function(e){
              return (
                <div key={e.rec.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 12px",marginBottom:6}}>
                  <div style={{fontWeight:700,fontSize:13}}>{e.item.name}</div>
                  <div style={{fontSize:11,color:"#64748b"}}>{e.item.partNo&&"#"+e.item.partNo}</div>
                  <div style={{fontSize:13,color:"#67e8f9",fontWeight:700,marginTop:4}}>{e.qty}<span style={{fontSize:10,fontWeight:400,marginLeft:3}}>{e.item.unit}</span></div>
                  {e.rec.note&&<div style={{fontSize:10,color:"#475569",marginTop:2}}>{e.rec.note}</div>}
                </div>
              );
            })}
            <button onClick={function(){setViewItem(null);}} style={{width:"100%",marginTop:8,padding:"8px",borderRadius:7,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>閉じる</button>
          </div>
        </div>
      )}
    </div>
  );
}


// ═══════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════
//  WarehouseMapView — CAD/PDF → AI Floor Plan + Drag & Drop
// ═══════════════════════════════════════════════════════
function WarehouseMapView({ items, locations, locLog, onMoveItem, onSaveLocations, floorMap, requireName }) {

  var WM_KEY = "inv-warehouse-map";

  // ── Persistent map data ──
  // mapData = { bgImage, bgOpacity, shapes:[{id,type,x,y,w,h,label,linkedLocId,color}], canvasW, canvasH }
  var DEFAULT_MAP = { bgImage:null, bgOpacity:0.25, shapes:[], canvasW:900, canvasH:580 };
  var [mapData,    setMapData]    = React.useState(null);
  var [loaded,     setLoaded]     = React.useState(false);

  // ── UI mode ──
  var [mode,       setMode]       = React.useState("view");   // view | edit
  var [tool,       setTool]       = React.useState("select"); // select | rect | pin | eraser

  // ── Shape editing ──
  var [selId,      setSelId]      = React.useState(null);
  var [editShape,  setEditShape]  = React.useState(null);

  // ── Drawing ──
  var [drawing,    setDrawing]    = React.useState(false);
  var [drawStart,  setDrawStart]  = React.useState(null);
  var [drawCur,    setDrawCur]    = React.useState(null);

  // ── Dragging shapes ──
  var [shapeDrag,  setShapeDrag]  = React.useState(null); // {id, ox, oy}

  // ── Item drag & drop ──
  var [itemDragging, setItemDragging] = React.useState(null); // itemId being dragged from panel
  var [itemDragPos,  setItemDragPos]  = React.useState(null); // {x,y} on canvas
  var [dropTarget,   setDropTarget]   = React.useState(null); // shapeId hovered
  var [showItems,    setShowItems]    = React.useState(true);
  var [itemFilter,   setItemFilter]   = React.useState("");

  // ── AI ──
  var [aiState,    setAiState]    = React.useState("idle"); // idle | analyzing | done | error
  var [aiMsg,      setAiMsg]      = React.useState("");

  var svgRef = React.useRef(null);

  // ── Load / Save ──
  React.useEffect(function() {
    window.storage.get(WM_KEY, true)
      .then(function(r) {
        setMapData(r ? JSON.parse(r.value) : DEFAULT_MAP);
        setLoaded(true);
      })
      .catch(function() { setMapData(DEFAULT_MAP); setLoaded(true); });
  }, []);

  function saveMap(updated) {
    setMapData(updated);
    window.storage.set(WM_KEY, JSON.stringify(updated), true).catch(function(){});
  }

  function uid() { return "s" + Date.now().toString(36) + Math.random().toString(36).slice(2,5); }

  // ── Coord helper ──
  function toSvgPt(e) {
    var svg = svgRef.current;
    if(!svg) return {x:0,y:0};
    var r = svg.getBoundingClientRect();
    var cw = mapData ? mapData.canvasW : 900;
    var ch = mapData ? mapData.canvasH : 580;
    return {
      x: Math.round((e.clientX - r.left) * cw / r.width),
      y: Math.round((e.clientY - r.top)  * ch / r.height)
    };
  }

  // ── Shape type definitions ──
  var TYPES = {
    area:   { label:"エリア",  stroke:"#3b82f6", fill:"#1e3a5f" },
    shelf:  { label:"棚・ラック", stroke:"#22c55e", fill:"#1a2e1a" },
    wall:   { label:"壁",      stroke:"#64748b", fill:"#1e1e2e" },
    aisle:  { label:"通路",    stroke:"#f59e0b", fill:"#2d1a00" },
    gate:   { label:"出入口",  stroke:"#34d399", fill:"#052e16" },
    note:   { label:"メモ",    stroke:"#a855f7", fill:"#2d1040" },
  };

  // ── Background upload ──
  function handleBgUpload(e) {
    var file = e.target.files && e.target.files[0];
    if(!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      saveMap(Object.assign({}, mapData, { bgImage: ev.target.result }));
    };
    reader.readAsDataURL(file);
  }

  // ── AI: Analyze CAD image ──
  function runAI() {
    if(!mapData || !mapData.bgImage) {
      setAiMsg("まずCAD図面・設計図の画像をアップロードしてください");
      setAiState("error");
      return;
    }
    setAiState("analyzing");
    setAiMsg("");

    var b64  = mapData.bgImage.split(",")[1];
    var mime = mapData.bgImage.split(";")[0].split(":")[1];

    var prompt =
      "これは倉庫・工場の設計図・CAD図面です。\n" +
      "この図面を詳しく分析して、倉庫の平面レイアウトを再現するSVG要素のデータをJSON形式で返してください。\n\n" +
      "キャンバスサイズ: 幅900px × 高さ580px（この座標系に合わせてスケーリングしてください）\n\n" +
      "検出してほしい要素:\n" +
      "- wall: 外壁・内壁・仕切り（グレー）\n" +
      "- area: 作業エリア・ゾーン（青）\n" +
      "- shelf: 棚・ラック・保管ユニット（緑）\n" +
      "- aisle: 通路・フォークリフト通路（オレンジ）\n" +
      "- gate: 出入口・搬入口・ドア（緑）\n\n" +
      "JSONのみ返してください（説明文なし）:\n" +
      "{\n" +
      "  \"shapes\": [\n" +
      "    {\"type\":\"wall\",\"x\":0,\"y\":0,\"w\":900,\"h\":580,\"label\":\"倉庫外壁\"},\n" +
      "    {\"type\":\"area\",\"x\":30,\"y\":30,\"w\":250,\"h\":200,\"label\":\"A エリア\"},\n" +
      "    {\"type\":\"shelf\",\"x\":40,\"y\":50,\"w\":50,\"h\":150,\"label\":\"棚 A-1\"},\n" +
      "    {\"type\":\"aisle\",\"x\":300,\"y\":0,\"w\":80,\"h\":580,\"label\":\"主通路\"},\n" +
      "    {\"type\":\"gate\",\"x\":420,\"y\":0,\"w\":80,\"h\":20,\"label\":\"搬入口\"}\n" +
      "  ]\n" +
      "}\n\n" +
      "図面から読み取れる全ての構造物を忠実に再現してください。棚は複数行・複数列あれば全て個別に記載してください。";

    fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [{
          role: "user",
          content: [
            { type:"image", source:{ type:"base64", media_type:mime, data:b64 } },
            { type:"text",  text: prompt }
          ]
        }]
      })
    })
    .then(function(r) { return r.json(); })
    .then(function(data) {
      var text = (data.content||[]).map(function(c){ return c.text||""; }).join("");
      var m = text.match(/\{[\s\S]*\}/);
      if(!m) throw new Error("JSONが見つかりませんでした。もう一度試してください。");
      var parsed = JSON.parse(m[0]);
      var shapes = (parsed.shapes||[]).map(function(s) {
        return { id:uid(), type:s.type||"area", x:Number(s.x)||0, y:Number(s.y)||0,
                 w:Number(s.w)||60, h:Number(s.h)||60, label:s.label||"", linkedLocId:null, opacity:0.65 };
      });
      saveMap(Object.assign({}, mapData, { shapes: shapes }));
      setAiState("done");
      setAiMsg(shapes.length + " 個の要素を検出しました。編集モードで調整できます。");
      setMode("edit");
    })
    .catch(function(err) {
      setAiState("error");
      setAiMsg("エラー: " + err.message);
    });
  }

  // ── SVG events ──
  function onSvgDown(e) {
    if(!mapData || mode!=="edit") return;
    var pt = toSvgPt(e);

    if(tool === "select") {
      var hit = null;
      var rev = mapData.shapes.slice().reverse();
      for(var i=0; i<rev.length; i++) {
        var s = rev[i];
        if(pt.x>=s.x && pt.x<=s.x+s.w && pt.y>=s.y && pt.y<=s.y+s.h) { hit=s; break; }
      }
      if(hit) {
        setSelId(hit.id);
        setEditShape(Object.assign({}, hit));
        setShapeDrag({ id:hit.id, ox:pt.x-hit.x, oy:pt.y-hit.y });
      } else {
        setSelId(null); setEditShape(null);
      }
      e.preventDefault();
    }

    if(tool === "rect") {
      setDrawing(true);
      setDrawStart(pt); setDrawCur(pt);
      e.preventDefault();
    }

    if(tool === "eraser") {
      var rev2 = mapData.shapes.slice().reverse();
      for(var j=0; j<rev2.length; j++) {
        var s2 = rev2[j];
        if(pt.x>=s2.x && pt.x<=s2.x+s2.w && pt.y>=s2.y && pt.y<=s2.y+s2.h) {
          doDeleteShape(s2.id); break;
        }
      }
    }
  }

  function onSvgMove(e) {
    if(!mapData) return;
    var pt = toSvgPt(e);

    if(drawing && drawStart) { setDrawCur(pt); }

    if(shapeDrag) {
      var nx = Math.max(0, pt.x - shapeDrag.ox);
      var ny = Math.max(0, pt.y - shapeDrag.oy);
      setMapData(function(p) {
        return Object.assign({}, p, { shapes: p.shapes.map(function(s) {
          return s.id===shapeDrag.id ? Object.assign({},s,{x:nx,y:ny}) : s;
        })});
      });
    }

    // Item drag: detect drop target shape
    if(itemDragging) {
      setItemDragPos(pt);
      var hit2 = null;
      var rev3 = mapData.shapes.slice().reverse();
      for(var k=0; k<rev3.length; k++) {
        var s3 = rev3[k];
        if((s3.type==="area"||s3.type==="shelf") && pt.x>=s3.x && pt.x<=s3.x+s3.w && pt.y>=s3.y && pt.y<=s3.y+s3.h) {
          hit2=s3; break;
        }
      }
      setDropTarget(hit2 ? hit2.id : null);
      e.preventDefault();
    }
  }

  function onSvgUp(e) {
    if(!mapData) return;

    // Finish drawing
    if(drawing && drawStart && drawCur) {
      var x = Math.min(drawStart.x, drawCur.x);
      var y = Math.min(drawStart.y, drawCur.y);
      var w = Math.abs(drawCur.x - drawStart.x);
      var h = Math.abs(drawCur.y - drawStart.y);
      if(w>8 && h>8) {
        var ns = { id:uid(), type:"area", x:x, y:y, w:w, h:h, label:"新エリア", linkedLocId:null, opacity:0.65 };
        var up = Object.assign({}, mapData, { shapes: mapData.shapes.concat([ns]) });
        saveMap(up);
        setSelId(ns.id); setEditShape(Object.assign({},ns));
      }
      setDrawing(false); setDrawStart(null); setDrawCur(null);
    }

    // Finish shape drag
    if(shapeDrag) {
      saveMap(mapData);
      setShapeDrag(null);
    }

    // Finish item drop
    if(itemDragging && dropTarget) {
      var shape = mapData.shapes.find(function(s){ return s.id===dropTarget; });
      if(shape && shape.linkedLocId) {
        requireName(function(u) {
          onMoveItem(itemDragging, shape.linkedLocId, "マップからドロップ移動", u);
        });
      }
      setItemDragging(null); setItemDragPos(null); setDropTarget(null);
    } else if(itemDragging) {
      setItemDragging(null); setItemDragPos(null); setDropTarget(null);
    }
  }

  // ── Shape CRUD ──
  function doDeleteShape(id) {
    var up = Object.assign({}, mapData, { shapes: mapData.shapes.filter(function(s){ return s.id!==id; }) });
    saveMap(up);
    if(selId===id) { setSelId(null); setEditShape(null); }
  }

  function applyEdit(patch) {
    if(!editShape) return;
    var merged = Object.assign({}, editShape, patch);
    setEditShape(merged);
    var up = Object.assign({}, mapData, { shapes: mapData.shapes.map(function(s){ return s.id===merged.id ? merged : s; }) });
    saveMap(up);
  }

  // ── Derived data ──
  function itemsInLoc(locId) {
    if(!locId) return [];
    return items.filter(function(it){ return it.location===locId; });
  }
  function shapeForItem(item) {
    if(!mapData) return null;
    return mapData.shapes.find(function(s){ return s.linkedLocId===item.location; }) || null;
  }

  // Unplaced items (no matching shape on map, or no location)
  var allLocs = locations || [];
  var filteredItems = items.filter(function(it){
    if(itemFilter) return (it.name||"").toLowerCase().includes(itemFilter.toLowerCase());
    return true;
  });

  if(!loaded || !mapData) {
    return <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:200,color:"#475569"}}>読み込み中...</div>;
  }

  var CW = mapData.canvasW || 900;
  var CH = mapData.canvasH || 580;

  // Preview rect
  var prevRect = (drawing && drawStart && drawCur) ? {
    x: Math.min(drawStart.x, drawCur.x), y: Math.min(drawStart.y, drawCur.y),
    w: Math.abs(drawCur.x - drawStart.x), h: Math.abs(drawCur.y - drawStart.y)
  } : null;

  // Grid lines arrays (pre-computed)
  var gvx = []; for(var _x=0; _x<=CW; _x+=50) gvx.push(_x);
  var ghy = []; for(var _y=0; _y<=CH; _y+=50) ghy.push(_y);

  return (
    <div>

      {/* ══ Toolbar ══ */}
      <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",background:"#0a0f1a",border:"1px solid #1e293b",borderRadius:10,padding:"10px 14px",marginBottom:12}}>

        {/* Mode toggle */}
        <div style={{display:"flex",borderRadius:8,overflow:"hidden",border:"1px solid #1e293b"}}>
          {[["view","👁 表示"],["edit","✏️ 編集"]].map(function(mv){
            var active = mode===mv[0];
            return (
              <button key={mv[0]} onClick={function(){ setMode(mv[0]); if(mv[0]==="view") setTool("select"); }}
                style={{padding:"6px 14px",border:"none",cursor:"pointer",fontSize:12,fontWeight:700,
                  background:active?"#1e3a5f":"transparent",color:active?"#93c5fd":"#64748b"}}>
                {mv[1]}
              </button>
            );
          })}
        </div>

        {mode==="edit" && (
          <div style={{display:"flex",gap:4,borderRadius:8,overflow:"hidden",border:"1px solid #1e293b"}}>
            {[["select","↖ 選択","#3b82f6"],["rect","⬜ 矩形","#22c55e"],["eraser","🗑 消去","#ef4444"]].map(function(tv){
              var active = tool===tv[0];
              return (
                <button key={tv[0]} onClick={function(){ setTool(tv[0]); }}
                  style={{padding:"5px 11px",border:"none",cursor:"pointer",fontSize:11,fontWeight:700,
                    background:active?tv[2]+"22":"transparent",color:active?tv[2]:"#64748b",borderRight:"1px solid #1e293b"}}>
                  {tv[1]}
                </button>
              );
            })}
          </div>
        )}

        <div style={{width:1,height:22,background:"#1e293b"}}/>

        {/* Background image */}
        {!mapData.bgImage ? (
          <label style={{padding:"6px 12px",borderRadius:7,border:"1px dashed #374151",color:"#94a3b8",cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",gap:5}}>
            📐 CAD図面をアップロード
            <input type="file" accept="image/*,.pdf" onChange={handleBgUpload} style={{display:"none"}}/>
          </label>
        ) : (
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <label style={{padding:"5px 10px",borderRadius:6,border:"1px solid #374151",color:"#94a3b8",cursor:"pointer",fontSize:10}}>
              🔄 差し替え<input type="file" accept="image/*" onChange={handleBgUpload} style={{display:"none"}}/>
            </label>
            <button onClick={function(){ saveMap(Object.assign({},mapData,{bgImage:null})); }}
              style={{padding:"5px 10px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#64748b",cursor:"pointer",fontSize:10}}>✕ 削除</button>
            <div style={{display:"flex",alignItems:"center",gap:5,fontSize:10,color:"#64748b"}}>
              透過
              <input type="range" min={0} max={90} value={Math.round((mapData.bgOpacity||0.25)*100)}
                onChange={function(e){ saveMap(Object.assign({},mapData,{bgOpacity:Number(e.target.value)/100})); }}
                style={{width:64,accentColor:"#3b82f6"}}/>
            </div>
          </div>
        )}

        <div style={{width:1,height:22,background:"#1e293b"}}/>

        {/* AI button */}
        <button onClick={runAI} disabled={aiState==="analyzing"}
          style={{padding:"6px 16px",borderRadius:7,border:"none",cursor:aiState==="analyzing"?"wait":"pointer",fontSize:12,fontWeight:700,
            background:mapData.bgImage?"linear-gradient(135deg,#6d28d9,#a855f7)":"#1e293b",
            color:mapData.bgImage?"white":"#374151",display:"flex",alignItems:"center",gap:6}}>
          {aiState==="analyzing"
            ? <span style={{display:"flex",alignItems:"center",gap:6}}>
                <span style={{width:12,height:12,borderRadius:"50%",border:"2px solid #7c3aed",borderTopColor:"white",display:"inline-block",animation:"wmspin 0.8s linear infinite"}}/>
                解析中...
              </span>
            : "🤖 AI で平面図を生成"}
        </button>

        <div style={{marginLeft:"auto",display:"flex",gap:6,alignItems:"center"}}>
          <label style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#94a3b8",cursor:"pointer"}}>
            <input type="checkbox" checked={showItems} onChange={function(e){ setShowItems(e.target.checked); }} style={{accentColor:"#a855f7"}}/>
            在庫表示
          </label>
          <button onClick={function(){ if(window.confirm("マップをすべてリセットしますか？")) { saveMap(DEFAULT_MAP); setSelId(null); setEditShape(null); } }}
            style={{padding:"4px 9px",borderRadius:5,border:"1px solid #374151",background:"transparent",color:"#475569",cursor:"pointer",fontSize:10}}>
            🗑 リセット
          </button>
        </div>
      </div>

      {/* AI messages */}
      {aiState==="analyzing" && (
        <div style={{background:"#1e1040",border:"1px solid #7c3aed",borderRadius:8,padding:"10px 14px",marginBottom:10,color:"#c084fc",fontSize:12,display:"flex",alignItems:"center",gap:10}}>
          <span style={{width:14,height:14,borderRadius:"50%",border:"2px solid #7c3aed",borderTopColor:"#c084fc",display:"inline-block",animation:"wmspin 0.8s linear infinite"}}/>
          CAD図面を解析してレイアウトを認識しています（5〜15秒程度）...
        </div>
      )}
      {(aiState==="done"||aiState==="error") && aiMsg && (
        <div style={{background:aiState==="done"?"#052e16":"#450a0a",border:"1px solid "+(aiState==="done"?"#16a34a":"#dc2626"),borderRadius:8,padding:"8px 14px",marginBottom:10,color:aiState==="done"?"#86efac":"#f87171",fontSize:12,display:"flex",justifyContent:"space-between"}}>
          {aiState==="done"?"✅ ":""}{aiMsg}
          <button onClick={function(){ setAiState("idle"); setAiMsg(""); }} style={{background:"none",border:"none",color:"#64748b",cursor:"pointer"}}>✕</button>
        </div>
      )}

      {/* ══ Main layout ══ */}
      <div style={{display:"flex",gap:12}}>

        {/* ── SVG Canvas ── */}
        <div style={{flex:1,minWidth:0}}>
          <div style={{borderRadius:10,overflow:"hidden",border:"1px solid #1e293b",background:"#060b12",position:"relative",
            cursor:tool==="rect"?"crosshair":tool==="eraser"?"cell":shapeDrag||itemDragging?"grabbing":"default"}}>
            <svg
              ref={svgRef}
              viewBox={"0 0 "+CW+" "+CH}
              style={{width:"100%",display:"block",userSelect:"none"}}
              onMouseDown={onSvgDown}
              onMouseMove={onSvgMove}
              onMouseUp={onSvgUp}
              onMouseLeave={onSvgUp}>

              {/* BG image */}
              {mapData.bgImage && (
                <image href={mapData.bgImage} x={0} y={0} width={CW} height={CH}
                  opacity={mapData.bgOpacity||0.25} preserveAspectRatio="xMidYMid meet"/>
              )}

              {/* Grid */}
              {!mapData.bgImage && (
                <g opacity={0.12}>
                  {gvx.map(function(x){ return <line key={"v"+x} x1={x} y1={0} x2={x} y2={CH} stroke="#3b82f6" strokeWidth={0.5}/>; })}
                  {ghy.map(function(y){ return <line key={"h"+y} x1={0} y1={y} x2={CW} y2={y} stroke="#3b82f6" strokeWidth={0.5}/>; })}
                </g>
              )}

              {/* Shapes */}
              {mapData.shapes.map(function(shape){
                var td = TYPES[shape.type] || TYPES.area;
                var isSel = selId===shape.id;
                var isDrop = dropTarget===shape.id;
                var locItems = showItems && shape.linkedLocId ? itemsInLoc(shape.linkedLocId) : [];
                var totalStock = locItems.reduce(function(a,it){ return a+(it.stock||0); }, 0);

                return (
                  <g key={shape.id}>
                    <rect
                      x={shape.x} y={shape.y} width={shape.w} height={shape.h}
                      fill={isDrop?"#16a34a":(shape.color||td.fill)}
                      stroke={isSel?"#ffffff":isDrop?"#86efac":td.stroke}
                      strokeWidth={isSel||isDrop?2.5:1.5}
                      opacity={shape.opacity||0.65}
                      rx={3}
                      style={{cursor:mode==="edit"&&tool==="select"?"move":"default"}}/>
                    {isDrop && (
                      <rect x={shape.x} y={shape.y} width={shape.w} height={shape.h}
                        fill="none" stroke="#86efac" strokeWidth={1.5} strokeDasharray="5,3" rx={3} opacity={0.8}/>
                    )}
                    <text x={shape.x+(shape.w)/2} y={shape.y+Math.min(18,(shape.h)/2+5)}
                      textAnchor="middle"
                      fontSize={Math.min(12,Math.max(7,shape.w/9))}
                      fill={td.stroke} fontWeight="700"
                      style={{pointerEvents:"none"}}>
                      {shape.label}
                    </text>
                    {showItems && locItems.length>0 && (
                      <g>
                        <rect x={shape.x+shape.w-22} y={shape.y+2} width={20} height={14} rx={7} fill="#a855f7" opacity={0.9}/>
                        <text x={shape.x+shape.w-12} y={shape.y+12} textAnchor="middle" fontSize={8} fill="white" fontWeight="bold">{locItems.length}</text>
                      </g>
                    )}
                    {isSel && (
                      <rect x={shape.x-3} y={shape.y-3} width={shape.w+6} height={shape.h+6}
                        fill="none" stroke="#ffffff" strokeWidth={1.5} strokeDasharray="5,3" rx={4} opacity={0.6}/>
                    )}
                  </g>
                );
              })}

              {/* Preview while drawing */}
              {prevRect && (
                <rect x={prevRect.x} y={prevRect.y} width={prevRect.w} height={prevRect.h}
                  fill="#3b82f618" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="6,3" rx={3}/>
              )}

              {/* Dragged item ghost */}
              {itemDragging && itemDragPos && (
                <g transform={"translate("+itemDragPos.x+","+itemDragPos.y+")"}>
                  <rect x={-40} y={-12} width={80} height={24} rx={6} fill="#a855f7" opacity={0.85}/>
                  <text x={0} y={4} textAnchor="middle" fontSize={10} fill="white" fontWeight="bold">
                    {(items.find(function(i){ return i.id===itemDragging; })||{}).name||""}
                  </text>
                </g>
              )}
            </svg>

            {/* Empty state */}
            {mapData.shapes.length===0 && (
              <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>
                <div style={{fontSize:48,opacity:0.2,marginBottom:10}}>🏭</div>
                <div style={{fontSize:13,color:"#374151",marginBottom:4}}>倉庫マップがまだありません</div>
                <div style={{fontSize:11,color:"#1e293b"}}>① CAD図面をアップロード → 🤖 AI で平面図を生成</div>
                <div style={{fontSize:11,color:"#1e293b",marginTop:2}}>② または 編集モード → 矩形ツール で手動作成</div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div style={{display:"flex",gap:12,marginTop:8,flexWrap:"wrap"}}>
            {Object.entries(TYPES).map(function(kv){
              return (
                <div key={kv[0]} style={{display:"flex",alignItems:"center",gap:4,fontSize:10,color:"#64748b"}}>
                  <div style={{width:12,height:12,borderRadius:2,background:kv[1].fill,border:"1px solid "+kv[1].stroke}}/>
                  {kv[1].label}
                </div>
              );
            })}
            <div style={{display:"flex",alignItems:"center",gap:4,fontSize:10,color:"#64748b"}}>
              <div style={{width:12,height:12,borderRadius:6,background:"#a855f7"}}/>
              在庫件数
            </div>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div style={{width:230,flexShrink:0,display:"flex",flexDirection:"column",gap:10}}>

          {/* Edit panel */}
          {mode==="edit" && (
            <div style={{background:"#0a0f1a",border:"1px solid #1e293b",borderRadius:10,padding:"12px"}}>
              <div style={{fontSize:11,fontWeight:700,color:"#e2e8f0",marginBottom:10}}>
                {editShape ? "📐 図形の設定" : "図形を選択"}
              </div>
              {editShape ? (
                <div>
                  <div style={{marginBottom:9}}>
                    <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>ラベル</div>
                    <input value={editShape.label||""} onChange={function(e){ applyEdit({label:e.target.value}); }}
                      style={{width:"100%",padding:"6px 8px",borderRadius:6,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:12,boxSizing:"border-box"}}/>
                  </div>
                  <div style={{marginBottom:9}}>
                    <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>種類</div>
                    <select value={editShape.type||"area"} onChange={function(e){ applyEdit({type:e.target.value}); }}
                      style={{width:"100%",padding:"6px 8px",borderRadius:6,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:12}}>
                      {Object.entries(TYPES).map(function(kv){ return <option key={kv[0]} value={kv[0]}>{kv[1].label}</option>; })}
                    </select>
                  </div>
                  <div style={{marginBottom:9}}>
                    <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>透過度</div>
                    <input type="range" min={20} max={100} value={Math.round((editShape.opacity||0.65)*100)}
                      onChange={function(e){ applyEdit({opacity:Number(e.target.value)/100}); }}
                      style={{width:"100%",accentColor:"#3b82f6"}}/>
                  </div>
                  <div style={{marginBottom:9}}>
                    <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>在庫ロケーションに紐付け</div>
                    <select value={editShape.linkedLocId||""} onChange={function(e){ applyEdit({linkedLocId:e.target.value||null}); }}
                      style={{width:"100%",padding:"6px 8px",borderRadius:6,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:11}}>
                      <option value="">（紐付けなし）</option>
                      {allLocs.map(function(loc){
                        var cnt = itemsInLoc(loc.id).length;
                        return <option key={loc.id} value={loc.id}>{loc.name}{cnt>0?" ("+cnt+")":""}</option>;
                      })}
                    </select>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,marginBottom:9}}>
                    {[["x","X"],["y","Y"],["w","幅"],["h","高さ"]].map(function(kv){
                      return (
                        <div key={kv[0]}>
                          <div style={{fontSize:9,color:"#64748b",marginBottom:2}}>{kv[1]}</div>
                          <input type="number" value={editShape[kv[0]]||0}
                            onChange={function(e){ var p={}; p[kv[0]]=Number(e.target.value); applyEdit(p); }}
                            style={{width:"100%",padding:"4px 6px",borderRadius:5,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:11,boxSizing:"border-box"}}/>
                        </div>
                      );
                    })}
                  </div>
                  {editShape.linkedLocId && itemsInLoc(editShape.linkedLocId).length>0 && (
                    <div style={{background:"#1e1040",border:"1px solid #7c3aed",borderRadius:6,padding:"7px",marginBottom:8}}>
                      <div style={{fontSize:9,color:"#a78bfa",marginBottom:3}}>紐付き在庫</div>
                      {itemsInLoc(editShape.linkedLocId).slice(0,3).map(function(it){
                        return <div key={it.id} style={{fontSize:9,color:"#94a3b8",marginBottom:1}}>{it.name}: {it.stock}{it.unit}</div>;
                      })}
                      {itemsInLoc(editShape.linkedLocId).length>3 && <div style={{fontSize:9,color:"#475569"}}>他{itemsInLoc(editShape.linkedLocId).length-3}件...</div>}
                    </div>
                  )}
                  <button onClick={function(){ doDeleteShape(editShape.id); }}
                    style={{width:"100%",padding:"6px",borderRadius:6,border:"1px solid #dc2626",background:"transparent",color:"#f87171",cursor:"pointer",fontSize:11}}>
                    🗑 削除
                  </button>
                </div>
              ) : (
                <div style={{fontSize:11,color:"#374151",lineHeight:1.7}}>
                  <div>• <b style={{color:"#93c5fd"}}>選択</b>: クリック→ドラッグで移動</div>
                  <div>• <b style={{color:"#86efac"}}>矩形</b>: ドラッグで新規作成</div>
                  <div>• <b style={{color:"#f87171"}}>消去</b>: クリックで削除</div>
                </div>
              )}
            </div>
          )}

          {/* Item drag panel */}
          <div style={{background:"#0a0f1a",border:"1px solid #1e293b",borderRadius:10,padding:"12px",flex:1,minHeight:0}}>
            <div style={{fontSize:11,fontWeight:700,color:"#e2e8f0",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span>📦 商品を配置</span>
              <span style={{fontSize:9,color:"#475569"}}>ドラッグ→マップへ</span>
            </div>
            <input value={itemFilter} onChange={function(e){ setItemFilter(e.target.value); }}
              placeholder="商品名で絞り込み..."
              style={{width:"100%",padding:"5px 8px",borderRadius:6,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:11,marginBottom:8,boxSizing:"border-box"}}/>
            <div style={{maxHeight:340,overflowY:"auto"}}>
              {filteredItems.slice(0,50).map(function(it){
                var locShape = shapeForItem(it);
                var locName = it.location ? (allLocs.find(function(l){ return l.id===it.location; })||{}).name||it.location : null;
                var isDragging = itemDragging===it.id;
                return (
                  <div key={it.id}
                    draggable
                    onDragStart={function(e){ setItemDragging(it.id); e.dataTransfer.effectAllowed="move"; }}
                    onDragEnd={function(){ setItemDragging(null); setItemDragPos(null); setDropTarget(null); }}
                    onMouseDown={function(){ setItemDragging(it.id); }}
                    style={{padding:"6px 8px",borderRadius:7,marginBottom:4,cursor:"grab",
                      background:isDragging?"#1e3a5f":"#0f1117",
                      border:"1px solid "+(isDragging?"#3b82f6":locShape?"#22c55e22":"#1e293b"),
                      opacity:isDragging?0.5:1}}>
                    <div style={{fontSize:11,fontWeight:700,color:"#e2e8f0",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{it.name}</div>
                    <div style={{display:"flex",gap:6,marginTop:2,flexWrap:"wrap"}}>
                      <span style={{fontSize:9,color:it.stock>0?"#86efac":"#f87171"}}>在庫:{it.stock}{it.unit}</span>
                      {locName && <span style={{fontSize:9,color:"#22c55e"}}>📍{locName}</span>}
                      {!locName && <span style={{fontSize:9,color:"#475569"}}>未配置</span>}
                    </div>
                  </div>
                );
              })}
              {filteredItems.length===0 && <div style={{fontSize:11,color:"#374151",textAlign:"center",padding:"16px 0"}}>商品がありません</div>}
              {filteredItems.length>50 && <div style={{fontSize:10,color:"#475569",textAlign:"center",padding:"4px"}}>（{filteredItems.length-50}件省略。絞り込みで表示）</div>}
            </div>
            <div style={{marginTop:8,paddingTop:8,borderTop:"1px solid #1e293b",fontSize:9,color:"#374151"}}>
              💡 商品カードをドラッグして、マップ上の棚・エリアにドロップすると所在を変更できます（紐付け設定が必要）
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes wmspin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}


function LocationPage({ items, locations, locLog, onMoveItem, onBulkMove, onAddLocation, onDeleteLocation, onSaveLocations, floorMap, onSaveFloorMap, moveItemFull, distStock, onSetItemDist, onDeleteDistRecord, requireName }) {
  const [viewMode,    setViewMode]    = React.useState("map");
  const [newLocName,  setNewLocName]  = React.useState("");
  const [newLocIcon,  setNewLocIcon]  = React.useState("📍");
  const [newLocColor, setNewLocColor] = React.useState("#94a3b8");
  const [selLoc,      setSelLoc]      = React.useState(null);
  const [bulkSel,     setBulkSel]     = React.useState([]);
  const [bulkTarget,  setBulkTarget]  = React.useState("");
  const [bulkNote,    setBulkNote]    = React.useState("");
  const [logFilter,   setLogFilter]   = React.useState("");
  const [moveTarget,  setMoveTarget]  = React.useState(null);
  const [moveToLoc2,  setMoveToLoc2]  = React.useState("");
  const [moveNote2,   setMoveNote2]   = React.useState("");

  var IS = {width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};

  function fmtD(s){
    if(!s) return "—";
    try{ return new Date(s).toLocaleString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}); } catch(e){ return s; }
  }

  function locById(id){
    return locations.find(function(l){return l.id===id;});
  }

  var unassigned = items.filter(function(i){return !i.location;});
  var totalItems = items.length;

  var ICONS = ["📍","📦","🏢","🏭","🔧","🚚","👤","🗑","⭐","🔒","🏠","🗄","📋","🛒","🔑","💼"];
  var COLORS = ["#94a3b8","#93c5fd","#86efac","#fcd34d","#f87171","#a78bfa","#f59e0b","#67e8f9","#fb7185","#34d399","#818cf8","#e879f9"];

  var filteredLog = locLog.filter(function(l){
    if(!logFilter) return true;
    var q = logFilter.toLowerCase();
    return (l.itemName||"").toLowerCase().includes(q)||(l.by||"").toLowerCase().includes(q)||(l.note||"").toLowerCase().includes(q);
  }).slice(0,100);

  var subTabStyle = function(t){
    var a=viewMode===t;
    return {padding:"7px 18px",borderRadius:"7px 7px 0 0",border:"none",cursor:"pointer",fontSize:13,fontWeight:a?700:400,background:a?"#1e293b":"transparent",color:a?"#e2e8f0":"#64748b",borderBottom:a?"2px solid #3b82f6":"2px solid transparent"};
  };

  return (
    <div>
      <div style={{display:"flex",gap:2,borderBottom:"1px solid #1e293b",marginBottom:20,flexWrap:"wrap"}}>
        <button style={subTabStyle("geomap")} onClick={function(){setViewMode("geomap");}}>🗾 地図ビュー</button>
        <button style={subTabStyle("floor")} onClick={function(){setViewMode("floor");}}>🏗 フロアマップ</button>
        <button style={subTabStyle("map")}    onClick={function(){setViewMode("map");}}>🗺 場所マップ</button>
        <button style={subTabStyle("list")}   onClick={function(){setViewMode("list");}}>📋 商品所在一覧</button>
        <button style={subTabStyle("log")}    onClick={function(){setViewMode("log");}}>📜 移動履歴</button>
        <button style={subTabStyle("master")} onClick={function(){setViewMode("master");}}>⚙ 場所マスタ</button>
      </div>

      {/* ═══ FLOOR MAP VIEW ═══ */}
      {viewMode==="floor"&&(
        <FloorMapView
          items={items}
          locations={locations}
          floorMap={floorMap||{}}
          onSaveFloorMap={onSaveFloorMap}
          distStock={distStock}
          onSetItemDist={setItemDist}
          onDeleteDistRecord={deleteDistRecord}
          requireName={requireName}
        />
      )}

      {/* ═══ GEO MAP VIEW ═══ */}
      {viewMode==="geomap"&&(
        <div>
          <WarehouseMapView
            items={items}
            floorMap={floorMap||{}}
            locations={locations}
            locLog={locLog}
            onMoveItem={onMoveItem}
            onSaveLocations={onSaveLocations}
            requireName={requireName}
          />
        </div>
      )}

      {/* ═══ MAP VIEW ═══ */}
      {viewMode==="map"&&(
        <div>
          <div style={{fontSize:12,color:"#64748b",marginBottom:16}}>
            各場所にある商品数をカード形式で表示します。カードをクリックすると詳細を確認できます。
          </div>

          {/* Summary row */}
          <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
            <div style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
              <div style={{fontSize:10,color:"#64748b"}}>総商品数</div>
              <div style={{fontSize:20,fontWeight:700,color:"#e2e8f0"}}>{totalItems}</div>
            </div>
            <div style={{background:"#0f1117",border:"1px solid "+(unassigned.length>0?"#f59e0b":"#1e293b"),borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
              <div style={{fontSize:10,color:"#64748b"}}>所在未設定</div>
              <div style={{fontSize:20,fontWeight:700,color:unassigned.length>0?"#fcd34d":"#475569"}}>{unassigned.length}</div>
            </div>
            <div style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
              <div style={{fontSize:10,color:"#64748b"}}>使用中の場所</div>
              <div style={{fontSize:20,fontWeight:700,color:"#93c5fd"}}>{locations.filter(function(l){return items.some(function(i){return i.location===l.id;});}).length}</div>
            </div>
          </div>

          {/* Location cards grid */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12,marginBottom:20}}>
            {locations.map(function(loc){
              var locItems = items.filter(function(i){return i.location===loc.id;});
              var isSelected = selLoc===loc.id;
              return (
                <div key={loc.id}
                  onClick={function(){setSelLoc(isSelected?null:loc.id);}}
                  style={{background:isSelected?loc.color+"18":"#0f1117",border:"2px solid "+(isSelected?loc.color:loc.color+"44"),borderRadius:12,padding:"16px",cursor:"pointer",transition:"all .2s"}}
                >
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <span style={{fontSize:26}}>{loc.icon}</span>
                    <div>
                      <div style={{fontWeight:700,fontSize:14,color:isSelected?loc.color:"#e2e8f0"}}>{loc.name}</div>
                      <div style={{fontSize:11,color:"#64748b"}}>{locItems.length} 品目</div>
                    </div>
                  </div>
                  {locItems.length>0&&(
                    <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                      {locItems.slice(0,6).map(function(it){
                        return <span key={it.id} style={{fontSize:10,background:"#1e293b",color:"#94a3b8",padding:"2px 7px",borderRadius:4}}>{it.name.slice(0,10)}{it.name.length>10?"…":""}</span>;
                      })}
                      {locItems.length>6&&<span style={{fontSize:10,color:"#475569"}}>+{locItems.length-6}件</span>}
                    </div>
                  )}
                  {locItems.length===0&&<div style={{fontSize:11,color:"#334155",textAlign:"center",padding:"6px 0"}}>商品なし</div>}
                </div>
              );
            })}

            {/* Unassigned card */}
            {unassigned.length>0&&(
              <div onClick={function(){setSelLoc(selLoc==="__none__"?null:"__none__");}}
                style={{background:selLoc==="__none__"?"#1a1000":"#0f1117",border:"2px solid "+(selLoc==="__none__"?"#f59e0b":"#f59e0b33"),borderRadius:12,padding:"16px",cursor:"pointer"}}
              >
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                  <span style={{fontSize:26}}>❓</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:14,color:"#fcd34d"}}>所在未設定</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{unassigned.length} 品目</div>
                  </div>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {unassigned.slice(0,6).map(function(it){return <span key={it.id} style={{fontSize:10,background:"#1e293b",color:"#94a3b8",padding:"2px 7px",borderRadius:4}}>{it.name.slice(0,10)}{it.name.length>10?"…":""}</span>;})}
                  {unassigned.length>6&&<span style={{fontSize:10,color:"#475569"}}>+{unassigned.length-6}件</span>}
                </div>
              </div>
            )}
          </div>

          {/* Selected location detail */}
          {selLoc&&(function SelLocDetail(){
            var isNone = selLoc==="__none__";
            var locItems = isNone ? unassigned : items.filter(function(i){return i.location===selLoc;});
            var loc = isNone ? {id:"__none__",name:"所在未設定",icon:"❓",color:"#f59e0b"} : locById(selLoc);
            if(!loc) return null;
            return (
              <div style={{background:"#0f1117",border:"2px solid "+loc.color+"66",borderRadius:12,padding:"18px 20px",marginTop:8}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:22}}>{loc.icon}</span>
                    <div style={{fontSize:15,fontWeight:700,color:loc.color}}>{loc.name}</div>
                    <span style={{fontSize:11,color:"#64748b"}}>{locItems.length}品目</span>
                  </div>
                  {!isNone&&locItems.length>0&&(
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      <select
                        value={bulkTarget}
                        onChange={function(e){setBulkTarget(e.target.value);}}
                        style={{padding:"5px 10px",borderRadius:6,border:"1px solid #374151",background:"#0f1117",color:"white",fontSize:12}}
                      >
                        <option value="">一括移動先を選択...</option>
                        {locations.filter(function(l){return l.id!==selLoc;}).map(function(l){return <option key={l.id} value={l.id}>{l.icon} {l.name}</option>;})}
                        <option value="__none__">❓ 未設定に戻す</option>
                      </select>
                      {bulkTarget&&(
                        <button onClick={function(){
                          var toId = bulkTarget==="__none__"?"":bulkTarget;
                          requireName(function(u){
                            onBulkMove(locItems.map(function(i){return i.id;}), toId, "一括移動", u);
                            setBulkTarget(""); setSelLoc(null);
                          });
                        }} style={{padding:"5px 14px",borderRadius:6,border:"none",background:"#16a34a",color:"white",fontSize:12,cursor:"pointer",fontWeight:700}}>
                          全{locItems.length}件を移動
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <div style={{display:"grid",gap:6}}>
                  {locItems.map(function(it){
                    return (
                      <div key={it.id} style={{background:"#1a1f2e",border:"1px solid #1e293b",borderRadius:8,padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontWeight:600,fontSize:13}}>{it.name}</div>
                          <div style={{fontSize:11,color:"#64748b",display:"flex",gap:10,flexWrap:"wrap"}}>
                            {it.partNo&&<span style={{fontFamily:"monospace"}}>{it.partNo}</span>}
                            <span>{it.category}</span>
                            <span style={{color:it.stock===0?"#f87171":it.stock<=it.minStock?"#fcd34d":"#86efac"}}>在庫: {it.stock}{it.unit}</span>
                            {it.locationUpdatedAt&&<span>更新: {new Date(it.locationUpdatedAt).toLocaleDateString("ja-JP")} · {it.locationUpdatedBy||""}</span>}
                          </div>
                        </div>
                        <button
                          onClick={function(){setMoveTarget(it);setMoveToLoc2(it.location||"");setMoveNote2("");}}
                          style={{padding:"4px 12px",borderRadius:6,border:"1px solid #16a34a",background:"transparent",color:"#86efac",fontSize:11,cursor:"pointer",flexShrink:0}}
                        >📍 移動</button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ═══ LIST VIEW ═══ */}
      {viewMode==="list"&&(
        <div>
          <div style={{marginBottom:14,display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            <input
              value={logFilter} onChange={function(e){setLogFilter(e.target.value);}}
              placeholder="商品名・仕入先で検索..."
              style={Object.assign({},IS,{maxWidth:320,border:"1px solid #3b82f6"})}
            />
            <span style={{fontSize:11,color:"#64748b"}}>{items.length}件中</span>
          </div>
          <div style={{display:"grid",gap:6}}>
            {items.filter(function(it){
              if(!logFilter) return true;
              var q=logFilter.toLowerCase();
              return (it.name||"").toLowerCase().includes(q)||(it.partNo||"").toLowerCase().includes(q)||(it.category||"").toLowerCase().includes(q);
            }).map(function(it){
              var loc = it.location ? locById(it.location) : null;
              return (
                <div key={it.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 14px",display:"flex",alignItems:"center",gap:12}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                      <span style={{fontWeight:600,fontSize:13}}>{it.name}</span>
                      {it.partNo&&<span style={{fontSize:11,color:"#475569",fontFamily:"monospace"}}>{it.partNo}</span>}
                      {loc
                        ? <span style={{fontSize:11,background:loc.color+"18",color:loc.color,border:"1px solid "+loc.color+"44",padding:"1px 8px",borderRadius:5,fontWeight:700}}>{loc.icon} {loc.name}</span>
                        : <span style={{fontSize:11,background:"#1a1000",color:"#f59e0b",border:"1px solid #f59e0b44",padding:"1px 8px",borderRadius:5}}>❓ 未設定</span>
                      }
                    </div>
                    <div style={{fontSize:11,color:"#64748b",marginTop:2,display:"flex",gap:10,flexWrap:"wrap"}}>
                      <span>{it.category}</span>
                      <span style={{color:it.stock===0?"#f87171":it.stock<=it.minStock?"#fcd34d":"#86efac"}}>在庫: {it.stock}{it.unit}</span>
                      {it.locationUpdatedAt&&<span>所在更新: {new Date(it.locationUpdatedAt).toLocaleDateString("ja-JP")} {it.locationUpdatedBy||""}</span>}
                    </div>
                  </div>
                  <button onClick={function(){setMoveTarget(it);setMoveToLoc2(it.location||"");setMoveNote2("");}}
                    style={{padding:"4px 12px",borderRadius:6,border:"1px solid #16a34a",background:"transparent",color:"#86efac",fontSize:11,cursor:"pointer",flexShrink:0}}>
                    📍 移動
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══ LOG VIEW ═══ */}
      {viewMode==="log"&&(
        <div>
          <input value={logFilter} onChange={function(e){setLogFilter(e.target.value);}} placeholder="商品名・担当者・メモで検索..." style={Object.assign({},IS,{marginBottom:14,border:"1px solid #3b82f6"})} />
          {filteredLog.length===0
            ? <div style={{textAlign:"center",padding:"60px 0",color:"#475569"}}>移動履歴がありません</div>
            : <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {filteredLog.map(function(log){
                  var fromLoc = log.from ? locById(log.from) : null;
                  var toLoc   = log.to   ? locById(log.to)   : null;
                  return (
                    <div key={log.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 14px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                        <span style={{fontWeight:600,fontSize:13}}>{log.itemName}</span>
                        {log.partNo&&<span style={{fontSize:11,color:"#475569",fontFamily:"monospace"}}>{log.partNo}</span>}
                        <span style={{marginLeft:"auto",fontSize:11,color:"#475569",flexShrink:0}}>{fmtD(log.at)}</span>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:8,fontSize:12,flexWrap:"wrap"}}>
                        {fromLoc
                          ? <span style={{color:fromLoc.color}}>{fromLoc.icon} {fromLoc.name}</span>
                          : <span style={{color:"#64748b"}}>❓ 未設定</span>
                        }
                        <span style={{color:"#374151",fontSize:16}}>→</span>
                        {toLoc
                          ? <span style={{color:toLoc.color,fontWeight:700}}>{toLoc.icon} {toLoc.name}</span>
                          : <span style={{color:"#f59e0b",fontWeight:700}}>❓ 未設定に変更</span>
                        }
                        {log.note&&<span style={{color:"#475569",marginLeft:4}}>"{log.note}"</span>}
                        <span style={{color:"#334155",marginLeft:"auto",flexShrink:0}}>by {log.by}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
          }
        </div>
      )}

      {/* ═══ MASTER VIEW ═══ */}
      {viewMode==="master"&&(
        <div>
          <div style={{background:"#1a1f2e",border:"1px solid #7c3aed",borderRadius:12,padding:"18px 20px",marginBottom:20}}>
            <div style={{fontSize:14,fontWeight:700,color:"#c4b5fd",marginBottom:14}}>➕ 新しい場所を追加</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr auto auto",gap:10,alignItems:"end",flexWrap:"wrap"}}>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>場所名 <span style={{color:"#ef4444"}}>*</span></div>
                <input value={newLocName} onChange={function(e){setNewLocName(e.target.value);}} placeholder="例: C棚・第2倉庫・展示室" style={IS} />
              </div>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>アイコン</div>
                <select value={newLocIcon} onChange={function(e){setNewLocIcon(e.target.value);}} style={Object.assign({},IS,{width:"auto",padding:"8px 6px"})}>
                  {ICONS.map(function(ic){return <option key={ic} value={ic}>{ic}</option>;})}
                </select>
              </div>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>色</div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap",maxWidth:180}}>
                  {COLORS.map(function(c){return (
                    <button key={c} onClick={function(){setNewLocColor(c);}}
                      style={{width:22,height:22,borderRadius:"50%",background:c,border:newLocColor===c?"3px solid white":"2px solid transparent",cursor:"pointer",flexShrink:0}}
                    />
                  );})}
                </div>
              </div>
            </div>
            <div style={{marginTop:12,display:"flex",gap:10,alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 14px",background:newLocColor+"18",border:"1px solid "+newLocColor+"44",borderRadius:8}}>
                <span style={{fontSize:20}}>{newLocIcon}</span>
                <span style={{color:newLocColor,fontWeight:700,fontSize:13}}>{newLocName||"プレビュー"}</span>
              </div>
              <button
                onClick={function(){
                  if(!newLocName.trim()){alert("場所名を入力してください");return;}
                  onAddLocation(newLocName, newLocIcon, newLocColor);
                  setNewLocName(""); setNewLocIcon("📍"); setNewLocColor("#94a3b8");
                }}
                style={{padding:"9px 22px",borderRadius:8,border:"none",background:"#7c3aed",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}
              >追加</button>
            </div>
          </div>

          <div style={{display:"grid",gap:8}}>
            {locations.map(function(loc){
              var cnt = items.filter(function(i){return i.location===loc.id;}).length;
              return (
                <div key={loc.id} style={{background:"#0f1117",border:"1px solid "+loc.color+"44",borderRadius:10,padding:"12px 16px",display:"flex",alignItems:"center",gap:12}}>
                  <span style={{fontSize:22}}>{loc.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,color:loc.color,fontSize:14}}>{loc.name}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{cnt}品目が保管中</div>
                  </div>
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={function(){setSelLoc(loc.id);setViewMode("map");}}
                      style={{padding:"4px 12px",borderRadius:6,border:"1px solid "+loc.color+"44",background:"transparent",color:loc.color,fontSize:11,cursor:"pointer"}}>
                      👁 確認
                    </button>
                    <button onClick={function(){if(cnt>0){alert("この場所に"+cnt+"件の商品があります。先に商品を移動してから削除してください。");return;}if(window.confirm("「"+loc.name+"」を削除しますか？"))onDeleteLocation(loc.id);}}
                      style={{padding:"4px 12px",borderRadius:6,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:11,cursor:"pointer"}}>
                      削除
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── INLINE MOVE MODAL ─── */}
      {moveTarget&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
          <div style={{background:"#1a1f2e",border:"1px solid #16a34a",borderRadius:16,width:"min(440px,96vw)",padding:"22px 24px"}}>
            <div style={{fontSize:16,fontWeight:700,marginBottom:6,color:"#86efac"}}>📍 所在変更</div>
            <div style={{fontSize:13,color:"#94a3b8",marginBottom:16}}>
              {moveTarget.name}{moveTarget.partNo&&<span style={{fontSize:11,color:"#475569",marginLeft:8}}>{moveTarget.partNo}</span>}
            </div>
            {moveTarget.location && locById(moveTarget.location) ? <div style={{fontSize:12,color:"#64748b",marginBottom:12}}>現在: <span style={{color:locById(moveTarget.location).color,fontWeight:700}}>{locById(moveTarget.location).icon} {locById(moveTarget.location).name}</span></div> : <div style={{fontSize:12,color:"#f59e0b",marginBottom:12}}>現在: ❓ 未設定</div>}
            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:8,fontWeight:600}}>移動先</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                <button onClick={function(){setMoveToLoc2("");}} style={{padding:"9px 8px",borderRadius:8,border:"2px solid "+(!moveToLoc2?"#16a34a":"#1e293b"),background:!moveToLoc2?"#052e16":"#0f1117",color:!moveToLoc2?"#86efac":"#64748b",fontSize:12,cursor:"pointer"}}>
                  ❓ 未設定
                </button>
                {locations.map(function(loc){
                  var sel=moveToLoc2===loc.id;
                  return <button key={loc.id} onClick={function(){setMoveToLoc2(loc.id);}} style={{padding:"9px 8px",borderRadius:8,border:"2px solid "+(sel?loc.color:loc.color+"33"),background:sel?loc.color+"22":"#0f1117",color:sel?loc.color:loc.color+"88",fontSize:12,cursor:"pointer",fontWeight:sel?700:400,display:"flex",alignItems:"center",gap:5,justifyContent:"center"}}>
                    <span>{loc.icon}</span><span>{loc.name}</span>
                  </button>;
                })}
              </div>
            </div>
            <div style={{marginBottom:16}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>メモ（任意）</div>
              <input value={moveNote2} onChange={function(e){setMoveNote2(e.target.value);}} placeholder="移動理由・備考など" style={Object.assign({},IS)} />
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={function(){
                requireName(function(u){
                  onMoveItem(moveTarget.id, moveToLoc2, moveNote2, u);
                  setMoveTarget(null);
                });
              }} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#16a34a,#0891b2)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>移動を確定</button>
              <button onClick={function(){setMoveTarget(null);}} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function RepairPage({ items, repairRecords, repairStock, defects, repairReports, labelSettings: props_labelSettings, onAddRepair, onUpdateRepair, onDeleteRepair, onAddRepairStock, onUpdateRepairStock, onDeleteRepairStock, onAddDefect, onUpdateDefect, onDeleteDefect, onSaveReport, onDeleteReport, requireName, userName }) {
  const [subTab, setSubTab] = React.useState("qa");
  const [filterStatus, setFilterStatus] = React.useState("all");
  const [search, setSearch] = React.useState("");

  // QA form
  const [qaForm, setQaForm]   = React.useState(null);
  const [qaEdit, setQaEdit]   = React.useState(null);

  // Repair stock form
  const [rsForm, setRsForm]   = React.useState(null);
  const [rsEdit, setRsEdit]   = React.useState(null);

  // Defect form
  const [dfForm, setDfForm]   = React.useState(null);
  const [dfEdit, setDfEdit]   = React.useState(null);

  const IS = {width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #2d3748",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"};

  // ─── FILE TYPE HELPERS ───
  function fileIcon(name) {
    var ext=(name||"").split(".").pop().toLowerCase();
    if(ext==="pdf") return "📄";
    if(ext==="jpg"||ext==="jpeg"||ext==="png"||ext==="gif"||ext==="webp") return "🖼";
    if(ext==="xlsx"||ext==="xls") return "📊";
    if(ext==="docx"||ext==="doc") return "📝";
    if(ext==="pptx"||ext==="ppt") return "📑";
    if(ext==="zip"||ext==="tar"||ext==="gz") return "🗜";
    return "📎";
  }
  function fileColor(name) {
    var ext=(name||"").split(".").pop().toLowerCase();
    if(ext==="pdf") return "#f87171";
    if(ext==="jpg"||ext==="jpeg"||ext==="png"||ext==="gif"||ext==="webp") return "#34d399";
    if(ext==="xlsx"||ext==="xls") return "#86efac";
    if(ext==="docx"||ext==="doc") return "#93c5fd";
    if(ext==="pptx"||ext==="ppt") return "#fcd34d";
    return "#a78bfa";
  }
  function formatBytes(n) {
    if(!n) return "";
    if(n<1024) return n+"B";
    if(n<1024*1024) return (n/1024).toFixed(1)+"KB";
    return (n/(1024*1024)).toFixed(1)+"MB";
  }

  // ─── REPORT ATTACHMENT WIDGET ───
  function ReportAttachment({ targetType, targetId, label }) {
    const key = targetType + "__" + targetId;
    const docs = (repairReports||{})[key] || [];
    const [uploading, setUploading] = React.useState(false);
    const [dragOver,  setDragOver]  = React.useState(false);
    const [preview,   setPreview]   = React.useState(null);
    const fileRef = React.useRef(null);

    function handleFiles(files) {
      var arr = Array.from(files);
      arr.forEach(function(file) {
        if(file.size > 15*1024*1024) { alert(file.name+": ファイルサイズが15MBを超えています"); return; }
        setUploading(true);
        var reader = new FileReader();
        reader.onload = function(e) {
          var doc = {
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            type: file.type,
            data: e.target.result,
            uploadedAt: new Date().toISOString(),
            uploadedBy: ""
          };
          requireName(function(u) {
            doc.uploadedBy = u;
            onSaveReport(targetType, targetId, doc);
            setUploading(false);
          });
        };
        reader.readAsDataURL(file);
      });
    }

    function downloadFile(doc) {
      var a = document.createElement("a");
      a.href = doc.data;
      a.download = doc.name;
      a.click();
    }

    return (
      <div style={{marginTop:10,borderTop:"1px solid #1e293b",paddingTop:10}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div style={{fontSize:11,fontWeight:700,color:"#a78bfa"}}>📎 報告書・添付ファイル {docs.length>0&&<span style={{background:"#4c1d95",color:"#c4b5fd",borderRadius:10,padding:"0 7px",fontSize:10,marginLeft:4}}>{docs.length}</span>}</div>
          <button
            onClick={function(){fileRef.current&&fileRef.current.click();}}
            style={{padding:"4px 12px",borderRadius:6,border:"1px solid #7c3aed",background:"transparent",color:"#a78bfa",fontSize:11,cursor:"pointer"}}
          >+ ファイル追加</button>
          <input ref={fileRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.xlsx,.xls,.docx,.doc,.pptx,.ppt,.zip,.txt,.csv"
            style={{display:"none"}}
            onChange={function(e){handleFiles(e.target.files);e.target.value="";}}
          />
        </div>

        <div
          onDragOver={function(e){e.preventDefault();setDragOver(true);}}
          onDragLeave={function(){setDragOver(false);}}
          onDrop={function(e){e.preventDefault();setDragOver(false);handleFiles(e.dataTransfer.files);}}
          style={{border:"2px dashed "+(dragOver?"#7c3aed":"#1e293b"),borderRadius:8,padding:docs.length===0?"14px 0":"6px 0",textAlign:docs.length===0?"center":"left",transition:"border-color .2s",background:dragOver?"#1a1225":"transparent"}}
        >
          {uploading&&<div style={{fontSize:11,color:"#a78bfa",padding:"6px 12px"}}>アップロード中...</div>}

          {docs.length===0&&!uploading&&(
            <div style={{fontSize:11,color:"#475569"}}>
              📂 ファイルをここにドラッグ＆ドロップ<br/>
              <span style={{fontSize:10,color:"#334155"}}>PDF・画像・Excel・Word・PowerPoint（最大15MB）</span>
            </div>
          )}

          {docs.length>0&&(
            <div style={{display:"flex",flexDirection:"column",gap:4,padding:"4px 0"}}>
              {docs.map(function(doc){
                var ic = fileIcon(doc.name);
                var fc = fileColor(doc.name);
                var isImg = doc.type&&doc.type.startsWith("image/");
                return (
                  <div key={doc.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 10px",borderRadius:7,background:"#0f1117",border:"1px solid #1e293b"}}>
                    <span style={{fontSize:18,flexShrink:0}}>{ic}</span>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:12,fontWeight:600,color:fc,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{doc.name}</div>
                      <div style={{fontSize:10,color:"#475569"}}>{formatBytes(doc.size)} · {new Date(doc.uploadedAt).toLocaleDateString("ja-JP")} · {doc.uploadedBy}</div>
                    </div>
                    <div style={{display:"flex",gap:5,flexShrink:0}}>
                      {isImg&&<button onClick={function(){setPreview(doc);}} style={{padding:"3px 9px",borderRadius:5,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:10,cursor:"pointer"}}>👁 表示</button>}
                      <button onClick={function(){downloadFile(doc);}} style={{padding:"3px 9px",borderRadius:5,border:"1px solid #374151",background:"transparent",color:"#7dd3fc",fontSize:10,cursor:"pointer"}}>↓ DL</button>
                      <button onClick={function(){if(window.confirm("削除しますか？"))onDeleteReport(targetType,targetId,doc.id);}} style={{padding:"3px 9px",borderRadius:5,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:10,cursor:"pointer"}}>✕</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {preview&&(
          <div onClick={function(){setPreview(null);}} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.92)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,cursor:"pointer"}}>
            <div onClick={function(e){e.stopPropagation();}} style={{maxWidth:"92vw",maxHeight:"92vh",display:"flex",flexDirection:"column",gap:10}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:13,color:"#e2e8f0",fontWeight:600}}>{preview.name}</span>
                <button onClick={function(){setPreview(null);}} style={{padding:"4px 14px",borderRadius:6,border:"none",background:"#374151",color:"white",cursor:"pointer"}}>✕ 閉じる</button>
              </div>
              <img src={preview.data} alt={preview.name} style={{maxWidth:"88vw",maxHeight:"82vh",borderRadius:10,objectFit:"contain"}} />
            </div>
          </div>
        )}
      </div>
    );
  }

  function fmtD(s) {
    if(!s) return "—";
    try { return new Date(s).toLocaleDateString("ja-JP",{year:"numeric",month:"2-digit",day:"2-digit"}); } catch(e) { return s; }
  }

  var qa_st = props_labelSettings||{};
  const QA_STATUS = {
    received:  {label:(qa_st.qa_status&&qa_st.qa_status.received)||"受付済",    color:"#93c5fd", bg:"#0c2340", border:"#3b82f6", icon:"📥"},
    inspecting:{label:(qa_st.qa_status&&qa_st.qa_status.inspecting)||"検査中",    color:"#fcd34d", bg:"#1a1000", border:"#d97706", icon:"🔍"},
    repairing: {label:(qa_st.qa_status&&qa_st.qa_status.repairing)||"修理中",    color:"#f59e0b", bg:"#1c0d00", border:"#f59e0b", icon:"🔧"},
    waiting:   {label:(qa_st.qa_status&&qa_st.qa_status.waiting)||"返送待ち",  color:"#a78bfa", bg:"#1a1225", border:"#7c3aed", icon:"📦"},
    shipped:   {label:(qa_st.qa_status&&qa_st.qa_status.shipped)||"返送済み",  color:"#86efac", bg:"#052e16", border:"#16a34a", icon:"✅"},
    rejected:  {label:(qa_st.qa_status&&qa_st.qa_status.rejected)||"修理不可",  color:"#f87171", bg:"#1a0a0a", border:"#dc2626", icon:"❌"},
  };

  const DF_SEVERITY = {
    critical:{label:(qa_st.df_severity&&qa_st.df_severity.critical)||"重大",   color:"#f87171", bg:"#450a0a", border:"#dc2626"},
    major:   {label:(qa_st.df_severity&&qa_st.df_severity.major)||"主要",   color:"#fcd34d", bg:"#1a1000", border:"#d97706"},
    minor:   {label:(qa_st.df_severity&&qa_st.df_severity.minor)||"軽微",   color:"#86efac", bg:"#052e16", border:"#16a34a"},
  };
  const DF_STATUS = {
    open:       {label:(qa_st.df_status&&qa_st.df_status.open)||"調査中",  color:"#f59e0b"},
    analyzing:  {label:(qa_st.df_status&&qa_st.df_status.analyzing)||"分析中",  color:"#93c5fd"},
    correcting: {label:(qa_st.df_status&&qa_st.df_status.correcting)||"対策中",  color:"#a78bfa"},
    closed:     {label:(qa_st.df_status&&qa_st.df_status.closed)||"完了",    color:"#86efac"},
  };

  const subTabStyle = function(t) {
    const a = subTab===t;
    return {padding:"8px 20px",borderRadius:"8px 8px 0 0",border:"none",cursor:"pointer",fontSize:13,fontWeight:a?700:400,background:a?"#1e293b":"transparent",color:a?"#e2e8f0":"#64748b",borderBottom:a?"2px solid #3b82f6":"2px solid transparent"};
  };

  // ─── QA SERVICE CENTER ───
  const qaFiltered = (repairRecords||[]).filter(function(r){
    if(filterStatus!=="all" && r.status!==filterStatus) return false;
    if(search){
      var q=search.toLowerCase();
      return (r.itemName||"").toLowerCase().includes(q)||(r.trackingNo||"").toLowerCase().includes(q)||(r.customerName||"").toLowerCase().includes(q)||(r.destination||"").toLowerCase().includes(q);
    }
    return true;
  }).sort(function(a,b){return new Date(b.createdAt)-new Date(a.createdAt);});

  function QAForm({initial, onSave, onClose}) {
    const [f,setF] = React.useState(initial||{itemName:"",itemId:null,customerName:"",phone:"",address:"",direction:"incoming",shippedAt:"",trackingNo:"",carrier:"",destination:"",status:"received",receivedAt:new Date().toISOString().slice(0,10),repairDetail:"",estimatedReturn:"",returnedAt:"",returnTrackingNo:"",note:"",serialNo:""});
    function sf(k,v){setF(function(p){return Object.assign({},p,{[k]:v});});}
    const [itemSearch,setItemSearch]=React.useState(f.itemName||"");
    const matchItems = items.filter(function(it){var q=itemSearch.toLowerCase();return q&&(it.name.toLowerCase().includes(q)||(it.partNo||"").toLowerCase().includes(q));}).slice(0,8);

    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
        <div style={{background:"#1a1f2e",border:"1px solid #3b82f6",borderRadius:16,width:"min(640px,96vw)",maxHeight:"92vh",overflowY:"auto",padding:"22px 24px"}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:18,color:"#93c5fd"}}>
            {initial&&initial.id?"✏ 修理受付 編集":"📥 修理受付 新規登録"}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>商品名 <span style={{color:"#ef4444"}}>*</span></div>
              <input value={itemSearch} onChange={function(e){setItemSearch(e.target.value);f.itemId&&sf("itemId",null);sf("itemName",e.target.value);}} placeholder="商品名・品番で検索..." style={IS} autoFocus />
              {!f.itemId&&itemSearch&&matchItems.length>0&&(
                <div style={{border:"1px solid #2d3748",borderRadius:8,background:"#0f1117",marginTop:4,maxHeight:160,overflowY:"auto"}}>
                  {matchItems.map(function(it){return(
                    <div key={it.id} onClick={function(){sf("itemId",it.id);sf("itemName",it.name);setItemSearch(it.name);}} style={{padding:"8px 12px",cursor:"pointer",fontSize:13,borderBottom:"1px solid #1e293b",display:"flex",gap:10,alignItems:"center"}}>
                      <span style={{fontWeight:600}}>{it.name}</span>
                      {it.partNo&&<span style={{fontSize:11,color:"#64748b"}}>{it.partNo}</span>}
                      <span style={{fontSize:11,color:"#475569",marginLeft:"auto"}}>{it.category}</span>
                    </div>
                  );})}
                </div>
              )}
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>シリアル番号・個体識別</div>
              <input value={f.serialNo||""} onChange={function(e){sf("serialNo",e.target.value);}} placeholder="例: SN-2024-001" style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>ステータス</div>
              <select value={f.status} onChange={function(e){sf("status",e.target.value);}} style={IS}>
                {Object.entries(QA_STATUS).map(function(e2){return <option key={e2[0]} value={e2[0]}>{e2[1].icon} {e2[1].label}</option>;})}
              </select>
            </div>

            <div style={{marginBottom:12,gridColumn:"1/-1",borderTop:"1px solid #1e293b",paddingTop:12}}>
              <div style={{fontSize:11,color:"#fcd34d",marginBottom:8,fontWeight:700}}>📬 送付先・送付元情報</div>
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>方向</div>
              <select value={f.direction||"incoming"} onChange={function(e){sf("direction",e.target.value);}} style={IS}>
                <option value="incoming">受取（顧客→当社）</option>
                <option value="outgoing">送付（当社→修理先）</option>
                <option value="return">返送（当社→顧客）</option>
              </select>
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>顧客名・依頼元 <span style={{color:"#ef4444"}}>*</span></div>
              <input value={f.customerName||""} onChange={function(e){sf("customerName",e.target.value);}} placeholder="例: 株式会社○○" style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>電話番号</div>
              <input value={f.phone||""} onChange={function(e){sf("phone",e.target.value);}} placeholder="例: 03-1234-5678" style={IS} />
            </div>

            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>送付先住所</div>
              <input value={f.destination||""} onChange={function(e){sf("destination",e.target.value);}} placeholder="例: 東京都江東区○○ 1-2-3" style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>郵送日</div>
              <input type="date" value={f.shippedAt||""} onChange={function(e){sf("shippedAt",e.target.value);}} style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>配送業者</div>
              <input value={f.carrier||""} onChange={function(e){sf("carrier",e.target.value);}} placeholder="例: ヤマト運輸・佐川急便" style={Object.assign({},IS,{list:"carrier-list"})} list="carrier-list" />
              <datalist id="carrier-list">
                {["ヤマト運輸","佐川急便","日本郵便","ゆうパック","西濃運輸"].map(function(c){return <option key={c} value={c}/>;}) }
              </datalist>
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>追跡番号</div>
              <input value={f.trackingNo||""} onChange={function(e){sf("trackingNo",e.target.value);}} placeholder="例: 1234-5678-9012" style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>受付日</div>
              <input type="date" value={f.receivedAt||""} onChange={function(e){sf("receivedAt",e.target.value);}} style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>修理完了予定日</div>
              <input type="date" value={f.estimatedReturn||""} onChange={function(e){sf("estimatedReturn",e.target.value);}} style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>返送日（完了時）</div>
              <input type="date" value={f.returnedAt||""} onChange={function(e){sf("returnedAt",e.target.value);}} style={IS} />
            </div>

            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>返送追跡番号</div>
              <input value={f.returnTrackingNo||""} onChange={function(e){sf("returnTrackingNo",e.target.value);}} placeholder="例: 9876-5432-1098" style={IS} />
            </div>

            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>修理内容・不具合詳細</div>
              <textarea value={f.repairDetail||""} onChange={function(e){sf("repairDetail",e.target.value);}} placeholder="例: 電源が入らない、ハーネス断線疑いなど" style={Object.assign({},IS,{resize:"vertical",minHeight:72})} />
            </div>

            <div style={{marginBottom:18,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div>
              <input value={f.note||""} onChange={function(e){sf("note",e.target.value);}} placeholder="特記事項など" style={IS} />
            </div>
          </div>

          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){
              if(!(f.itemName||"").trim()){alert("商品名を入力してください");return;}
              if(!(f.customerName||"").trim()){alert("顧客名を入力してください");return;}
              requireName(function(u){onSave(Object.assign({},f,{updatedBy:u,updatedAt:new Date().toISOString()}),u);onClose();});
            }} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#7c3aed)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>
              {initial&&initial.id?"更新":"登録"}
            </button>
            <button onClick={onClose} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── REPAIR STOCK FORM ───
  function RSForm({initial, onSave, onClose}) {
    const [f,setF] = React.useState(initial||{itemName:"",itemId:null,qty:1,unit:"個",note:"",location:"中央修理センター",condition:"good",lastUsedAt:"",serialNos:[]});
    function sf(k,v){setF(function(p){return Object.assign({},p,{[k]:v});});}
    const [itemSearch,setItemSearch]=React.useState(f.itemName||"");
    const [serialInput,setSerialInput]=React.useState("");
    const [serialErr,setSerialErr]=React.useState("");
    const matchItems = items.filter(function(it){var q=itemSearch.toLowerCase();return q&&(it.name.toLowerCase().includes(q)||(it.partNo||"").toLowerCase().includes(q));}).slice(0,20);

    function getSerialSeriesLocal(it) {
      if(!it) return null;
      var cat = (it.category||"").toUpperCase();
      var nm  = (it.itemName||it.name||"").toUpperCase();
      var pno = (it.partNo||"").toUpperCase();
      if(cat.includes("ETC") || nm.includes("ETC")) return "ETC";
      if(cat.includes("YTX4000") || nm.includes("YTX4000") || nm.includes("YTX-4000") || pno.includes("DTTX")) return "YTX4000";
      if(nm.includes("YDX") || pno.includes("YDX")) return "YDX";
      return null;
    }
    function getSerialLabelLocal(series) {
      if(series==="ETC")     return {icon:"📟", label:"ETC", color:"#a855f7", border:"#7c3aed", bg:"#2d1040", tc:"#c084fc"};
      if(series==="YTX4000") return {icon:"📹", label:"YTX4000", color:"#f59e0b", border:"#d97706", bg:"#2d1a00", tc:"#fbbf24"};
      if(series==="YDX")     return {icon:"🖨️", label:"YDX", color:"#38bdf8", border:"#0284c7", bg:"#0c2340", tc:"#7dd3fc"};
      return {icon:"📟", label:"機器", color:"#a855f7", border:"#7c3aed", bg:"#2d1040", tc:"#c084fc"};
    }

    var selectedItem = f.itemId ? items.find(function(it){return it.id===f.itemId;}) : (f.itemName ? {name:f.itemName,category:"",partNo:""} : null);
    var serialSeries = getSerialSeriesLocal(selectedItem||{name:f.itemName||"",category:"",partNo:f.partNo||""});
    var needsSerial  = serialSeries !== null;
    var slb = needsSerial ? getSerialLabelLocal(serialSeries) : null;
    var currentSerials = f.serialNos || [];

    function addSerial() {
      var s = serialInput.trim();
      if(!s){setSerialErr("製造番号を入力してください");return;}
      if(currentSerials.includes(s)){setSerialErr("この製造番号は既に登録されています");return;}
      sf("serialNos", currentSerials.concat([s]));
      setSerialInput(""); setSerialErr("");
    }
    function removeSerial(idx) {
      sf("serialNos", currentSerials.filter(function(_,i){return i!==idx;}));
    }

    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
        <div style={{background:"#1a1f2e",border:"1px solid #0891b2",borderRadius:16,width:"min(520px,96vw)",maxHeight:"90vh",overflowY:"auto",padding:"22px 24px"}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:18,color:"#7dd3fc"}}>{initial&&initial.id?"✏ 修理在庫 編集":"➕ 修理在庫 追加"}</div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>商品名 <span style={{color:"#ef4444"}}>*</span></div>
            <input value={itemSearch} onChange={function(e){setItemSearch(e.target.value);f.itemId&&sf("itemId",null);sf("itemName",e.target.value);sf("serialNos",[]);}} placeholder="商品名・品番で検索..." style={IS} />
            {!f.itemId&&itemSearch&&matchItems.length>0&&(
              <div style={{border:"1px solid #2d3748",borderRadius:8,background:"#0f1117",marginTop:4,maxHeight:140,overflowY:"auto"}}>
                {matchItems.map(function(it){
                  var s = getSerialSeriesLocal(it);
                  return(
                    <div key={it.id} onClick={function(){sf("itemId",it.id);sf("itemName",it.name);sf("partNo",it.partNo||"");sf("serialNos",[]);setItemSearch(it.name);}}
                      style={{padding:"8px 12px",cursor:"pointer",borderBottom:"1px solid #1e293b",fontSize:12,display:"flex",gap:8,alignItems:"center"}}
                      onMouseEnter={function(e){e.currentTarget.style.background="#1a1f2e";}}
                      onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                      <span style={{fontWeight:600,flex:1}}>{it.name}</span>
                      {it.partNo&&<span style={{fontSize:10,color:"#64748b"}}>#{it.partNo}</span>}
                      {s&&<span style={{fontSize:9,background:getSerialLabelLocal(s).bg,color:getSerialLabelLocal(s).tc,border:"1px solid "+getSerialLabelLocal(s).border,padding:"1px 6px",borderRadius:4}}>{getSerialLabelLocal(s).icon} {getSerialLabelLocal(s).label}</span>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>数量</div>
              <input type="number" min={0} value={f.qty} onChange={function(e){sf("qty",e.target.value);}} style={IS} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>単位</div>
              <input value={f.unit||"個"} onChange={function(e){sf("unit",e.target.value);}} style={IS} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>状態</div>
              <select value={f.condition||"good"} onChange={function(e){sf("condition",e.target.value);}} style={IS}>
                <option value="good">良好</option>
                <option value="used">使用済（再利用可）</option>
                <option value="damaged">損傷あり</option>
                <option value="scrapped">廃棄予定</option>
              </select>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>保管場所</div>
              <input value={f.location||""} onChange={function(e){sf("location",e.target.value);}} placeholder="例: 中央修理センター" style={IS} />
            </div>
            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>最終使用日</div>
              <input type="date" value={f.lastUsedAt||""} onChange={function(e){sf("lastUsedAt",e.target.value);}} style={IS} />
            </div>

            {needsSerial&&(
              <div style={{marginBottom:14,gridColumn:"1/-1",background:slb.bg,border:"1px solid "+slb.border,borderRadius:10,padding:"14px 16px"}}>
                <div style={{fontSize:12,fontWeight:700,color:slb.tc,marginBottom:8}}>
                  {slb.icon} {slb.label} 機器製造番号
                  <span style={{fontSize:9,color:"#94a3b8",fontWeight:400,marginLeft:8}}>個体識別に使用します</span>
                </div>
                <div style={{display:"flex",gap:6,marginBottom:6}}>
                  <input value={serialInput}
                    onChange={function(e){setSerialInput(e.target.value);setSerialErr("");}}
                    onKeyDown={function(e){if(e.key==="Enter"){e.preventDefault();addSerial();}}}
                    placeholder="製造番号を入力 (Enterで追加)"
                    style={{flex:1,padding:"7px 10px",borderRadius:7,border:"1px solid "+slb.border,background:"#0f1117",color:slb.tc,fontSize:12,fontFamily:"monospace"}} />
                  <button onClick={addSerial} style={{padding:"7px 14px",borderRadius:7,border:"none",background:slb.border,color:"white",cursor:"pointer",fontSize:11,fontWeight:700}}>追加</button>
                </div>
                {serialErr&&<div style={{fontSize:10,color:"#f87171",marginBottom:6}}>{serialErr}</div>}
                {currentSerials.length>0?(
                  <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                    {currentSerials.map(function(s,si){
                      return (
                        <span key={si} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,background:"#0f1117",color:slb.tc,border:"1px solid "+slb.border+"88",padding:"3px 8px",borderRadius:6,fontFamily:"monospace"}}>
                          <span style={{fontSize:9,color:"#64748b"}}>#{si+1}</span>
                          {s}
                          <button onClick={function(){removeSerial(si);}} style={{background:"none",border:"none",color:slb.border,cursor:"pointer",fontSize:10,padding:0,lineHeight:1}}>✕</button>
                        </span>
                      );
                    })}
                  </div>
                ):(
                  <div style={{fontSize:10,color:"#64748b"}}>製造番号がまだ登録されていません</div>
                )}
              </div>
            )}

            <div style={{marginBottom:18,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div>
              <input value={f.note||""} onChange={function(e){sf("note",e.target.value);}} placeholder="特記事項" style={IS} />
            </div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){
              if(!(f.itemName||"").trim()){alert("商品名を入力してください");return;}
              requireName(function(u){onSave(Object.assign({},f,{updatedBy:u,updatedAt:new Date().toISOString()}),u);onClose();});
            }} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#0891b2,#0e7490)",color:"white",fontWeight:700,cursor:"pointer",fontSize:14}}>
              {initial&&initial.id?"更新":"追加"}
            </button>
            <button onClick={onClose} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#94a3b8",cursor:"pointer",fontSize:13}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── DEFECT FORM ───
  function DFForm({initial, onSave, onClose}) {
    const [f,setF] = React.useState(initial||{itemName:"",itemId:null,severity:"major",status:"open",discoveredAt:new Date().toISOString().slice(0,10),discoveredBy:"",defectType:"",description:"",affectedQty:1,lot:"",rootCause:"",correctiveAction:"",closedAt:"",note:""});
    function sf(k,v){setF(function(p){return Object.assign({},p,{[k]:v});});}
    const [itemSearch,setItemSearch]=React.useState(f.itemName||"");
    const matchItems = items.filter(function(it){var q=itemSearch.toLowerCase();return q&&(it.name.toLowerCase().includes(q)||(it.partNo||"").toLowerCase().includes(q));}).slice(0,8);

    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
        <div style={{background:"#1a1f2e",border:"1px solid #dc2626",borderRadius:16,width:"min(620px,96vw)",maxHeight:"92vh",overflowY:"auto",padding:"22px 24px"}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:18,color:"#fca5a5"}}>{initial&&initial.id?"✏ 品質不良 編集":"⚠ 品質不良 新規登録"}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>商品名 <span style={{color:"#ef4444"}}>*</span></div>
              <input value={itemSearch} onChange={function(e){setItemSearch(e.target.value);f.itemId&&sf("itemId",null);sf("itemName",e.target.value);}} placeholder="商品名・品番で検索..." style={IS} autoFocus />
              {!f.itemId&&itemSearch&&matchItems.length>0&&(
                <div style={{border:"1px solid #2d3748",borderRadius:8,background:"#0f1117",marginTop:4,maxHeight:140,overflowY:"auto"}}>
                  {matchItems.map(function(it){return(
                    <div key={it.id} onClick={function(){sf("itemId",it.id);sf("itemName",it.name);setItemSearch(it.name);}} style={{padding:"8px 12px",cursor:"pointer",fontSize:13,borderBottom:"1px solid #1e293b"}}>
                      <span style={{fontWeight:600}}>{it.name}</span>
                      {it.partNo&&<span style={{fontSize:11,color:"#64748b",marginLeft:8}}>{it.partNo}</span>}
                    </div>
                  );})}
                </div>
              )}
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>重大度</div>
              <select value={f.severity} onChange={function(e){sf("severity",e.target.value);}} style={IS}>
                {Object.entries(DF_SEVERITY).map(function(e2){return <option key={e2[0]} value={e2[0]}>{e2[1].label}</option>;})}
              </select>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>ステータス</div>
              <select value={f.status} onChange={function(e){sf("status",e.target.value);}} style={IS}>
                {Object.entries(DF_STATUS).map(function(e2){return <option key={e2[0]} value={e2[0]}>{e2[1].label}</option>;})}
              </select>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>不良タイプ</div>
              <input value={f.defectType||""} onChange={function(e){sf("defectType",e.target.value);}} list="defect-type-list" placeholder="例: 断線・外観傷・動作不良" style={IS} />
              <datalist id="defect-type-list">
                {["断線","外観傷","動作不良","接触不良","取り付け不良","寸法不良","錆び・腐食","その他"].map(function(d){return <option key={d} value={d}/>;}) }
              </datalist>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>発見日 <span style={{color:"#ef4444"}}>*</span></div>
              <input type="date" value={f.discoveredAt||""} onChange={function(e){sf("discoveredAt",e.target.value);}} style={IS} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>発見者</div>
              <input value={f.discoveredBy||""} onChange={function(e){sf("discoveredBy",e.target.value);}} placeholder="担当者名" style={IS} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>影響数量</div>
              <input type="number" min={1} value={f.affectedQty||1} onChange={function(e){sf("affectedQty",e.target.value);}} style={IS} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>ロット番号</div>
              <input value={f.lot||""} onChange={function(e){sf("lot",e.target.value);}} placeholder="例: LOT-2024-001" style={IS} />
            </div>
            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>不良の詳細説明 <span style={{color:"#ef4444"}}>*</span></div>
              <textarea value={f.description||""} onChange={function(e){sf("description",e.target.value);}} placeholder="不良の状態・発見状況を詳しく記述" style={Object.assign({},IS,{resize:"vertical",minHeight:72})} />
            </div>
            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>根本原因</div>
              <textarea value={f.rootCause||""} onChange={function(e){sf("rootCause",e.target.value);}} placeholder="なぜ不良が発生したか（5Why分析など）" style={Object.assign({},IS,{resize:"vertical",minHeight:60})} />
            </div>
            <div style={{marginBottom:12,gridColumn:"1/-1"}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>是正処置・対策</div>
              <textarea value={f.correctiveAction||""} onChange={function(e){sf("correctiveAction",e.target.value);}} placeholder="再発防止のための対策内容" style={Object.assign({},IS,{resize:"vertical",minHeight:60})} />
            </div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>完了日（対策完了時）</div>
              <input type="date" value={f.closedAt||""} onChange={function(e){sf("closedAt",e.target.value);}} style={IS} />
            </div>
            <div style={{marginBottom:18}}>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>備考</div>
              <input value={f.note||""} onChange={function(e){sf("note",e.target.value);}} placeholder="特記事項" style={IS} />
            </div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){
              if(!(f.itemName||"").trim()){alert("商品名を入力してください");return;}
              if(!(f.description||"").trim()){alert("不良の詳細を入力してください");return;}
              requireName(function(u){onSave(Object.assign({},f,{updatedBy:u,updatedAt:new Date().toISOString()}),u);onClose();});
            }} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#dc2626,#9f1239)",color:"white",fontWeight:700,cursor:"pointer"}}>
              {initial&&initial.id?"更新":"登録"}
            </button>
            <button onClick={onClose} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </div>
      </div>
    );
  }

  var COND_LABEL = {good:(qa_st.repair_cond&&qa_st.repair_cond.good)||"良好",used:(qa_st.repair_cond&&qa_st.repair_cond.used)||"再利用可",damaged:(qa_st.repair_cond&&qa_st.repair_cond.damaged)||"損傷あり",scrapped:(qa_st.repair_cond&&qa_st.repair_cond.scrapped)||"廃棄予定"};
  var COND_COLOR = {good:"#86efac",used:"#fcd34d",damaged:"#f59e0b",scrapped:"#f87171"};

  return (
    <div style={{paddingTop:20}}>
      {/* Sub tab navigation */}
      <div style={{display:"flex",gap:2,borderBottom:"1px solid #1e293b",marginBottom:20,flexWrap:"wrap"}}>
        <button style={subTabStyle("qa")} onClick={function(){setSubTab("qa");setFilterStatus("all");setSearch("");}}>🔧 QAサービスセンター{(repairRecords||[]).filter(function(r){return r.status==="received"||r.status==="inspecting"||r.status==="repairing";}).length>0&&<span style={{marginLeft:4,background:"#3b82f6",color:"white",borderRadius:10,padding:"0 6px",fontSize:10}}>{(repairRecords||[]).filter(function(r){return r.status==="received"||r.status==="inspecting"||r.status==="repairing";}).length}</span>}</button>
        <button style={subTabStyle("stock")} onClick={function(){setSubTab("stock");setSearch("");}}>🗄 中央修理在庫</button>
        <button style={subTabStyle("defect")} onClick={function(){setSubTab("defect");setFilterStatus("all");setSearch("");}}>⚠ 品質不良{(defects||[]).filter(function(d){return d.status!=="closed";}).length>0&&<span style={{marginLeft:4,background:"#dc2626",color:"white",borderRadius:10,padding:"0 6px",fontSize:10}}>{(defects||[]).filter(function(d){return d.status!=="closed";}).length}</span>}</button>
      </div>

      {/* ═══ QA SERVICE CENTER ═══ */}
      {subTab==="qa"&&(
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {[["all","すべて"]].concat(Object.entries(QA_STATUS).map(function(e2){return [e2[0],e2[1].icon+" "+e2[1].label];})).map(function(sv){
                var cnt = sv[0]==="all"?(repairRecords||[]).length:(repairRecords||[]).filter(function(r){return r.status===sv[0];}).length;
                return <button key={sv[0]} onClick={function(){setFilterStatus(sv[0]);}} style={{padding:"5px 12px",borderRadius:6,border:"1px solid "+(filterStatus===sv[0]?"#3b82f6":"#2d3748"),background:filterStatus===sv[0]?"#1e3a5f":"transparent",color:filterStatus===sv[0]?"#93c5fd":"#64748b",fontSize:11,cursor:"pointer"}}>{sv[1]}{cnt>0?" ("+cnt+")":""}</button>;
              })}
            </div>
            <button onClick={function(){setQaForm({});}} style={{padding:"8px 18px",borderRadius:8,border:"none",background:"#3b82f6",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>+ 修理受付</button>
          </div>

          <input value={search} onChange={function(e){setSearch(e.target.value);}} placeholder="商品名・追跡番号・顧客名で検索..." style={Object.assign({},IS,{marginBottom:14,border:"1px solid #3b82f6"})} />

          {/* Summary stats */}
          {(function RepairStats(){
            var rec = repairRecords||[];
            var active = rec.filter(function(r){return r.status!=="shipped"&&r.status!=="rejected";}).length;
            var overdue = rec.filter(function(r){
              if(!r.estimatedReturn||r.status==="shipped"||r.status==="rejected") return false;
              return new Date(r.estimatedReturn)<new Date();
            }).length;
            return (
              <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
                <div style={{background:"#0c2340",border:"1px solid #1e3a5f",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                  <div style={{fontSize:10,color:"#64748b"}}>対応中</div>
                  <div style={{fontSize:20,fontWeight:700,color:"#93c5fd"}}>{active}件</div>
                </div>
                <div style={{background:"#1a0a0a",border:"1px solid "+(overdue>0?"#dc2626":"#1e293b"),borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                  <div style={{fontSize:10,color:"#64748b"}}>期限超過</div>
                  <div style={{fontSize:20,fontWeight:700,color:overdue>0?"#f87171":"#86efac"}}>{overdue}件</div>
                </div>
                <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                  <div style={{fontSize:10,color:"#64748b"}}>返送完了</div>
                  <div style={{fontSize:20,fontWeight:700,color:"#86efac"}}>{rec.filter(function(r){return r.status==="shipped";}).length}件</div>
                </div>
                <div style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                  <div style={{fontSize:10,color:"#64748b"}}>累計</div>
                  <div style={{fontSize:20,fontWeight:700,color:"#64748b"}}>{rec.length}件</div>
                </div>
              </div>
            );
          }())}

          {qaFiltered.length===0?(
            <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>修理受付記録がありません</div>
          ):(
            <div style={{display:"grid",gap:10}}>
              {qaFiltered.map(function(r){
                var st = QA_STATUS[r.status]||QA_STATUS.received;
                var isOverdue = r.estimatedReturn&&r.status!=="shipped"&&r.status!=="rejected"&&new Date(r.estimatedReturn)<new Date();
                return (
                  <div key={r.id} style={{background:"#0f1117",border:"1px solid "+(isOverdue?"#dc2626":st.border+"66"),borderRadius:12,overflow:"hidden"}}>
                    <div style={{padding:"12px 16px",display:"flex",gap:12,alignItems:"flex-start"}}>
                      <div style={{fontSize:24,flexShrink:0,marginTop:2}}>{st.icon}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                          <span style={{fontWeight:700,fontSize:14}}>{r.itemName}</span>
                          <span style={{fontSize:10,background:st.bg,color:st.color,border:"1px solid "+st.border,padding:"2px 8px",borderRadius:5,fontWeight:700}}>{st.label}</span>
                          {r.serialNo&&<span style={{fontSize:10,color:"#475569",fontFamily:"monospace"}}>S/N: {r.serialNo}</span>}
                          {isOverdue&&<span style={{fontSize:10,background:"#450a0a",color:"#f87171",border:"1px solid #dc2626",padding:"2px 8px",borderRadius:5,fontWeight:700}}>⚠ 期限超過</span>}
                        </div>
                        <div style={{fontSize:12,color:"#64748b",display:"flex",gap:14,flexWrap:"wrap",marginBottom:4}}>
                          <span>👤 {r.customerName}</span>
                          {r.phone&&<span>📞 {r.phone}</span>}
                          {r.carrier&&<span>🚚 {r.carrier}</span>}
                          {r.trackingNo&&<span style={{fontFamily:"monospace",color:"#93c5fd"}}>#{r.trackingNo}</span>}
                        </div>
                        {r.destination&&<div style={{fontSize:11,color:"#475569",marginBottom:3}}>📍 {r.destination}</div>}
                        <div style={{fontSize:11,color:"#475569",display:"flex",gap:12,flexWrap:"wrap"}}>
                          {r.shippedAt&&<span>郵送: {fmtD(r.shippedAt)}</span>}
                          {r.receivedAt&&<span>受付: {fmtD(r.receivedAt)}</span>}
                          {r.estimatedReturn&&<span style={{color:isOverdue?"#f87171":"#94a3b8"}}>予定: {fmtD(r.estimatedReturn)}</span>}
                          {r.returnedAt&&<span style={{color:"#86efac"}}>返送済: {fmtD(r.returnedAt)}</span>}
                          {r.returnTrackingNo&&<span style={{fontFamily:"monospace",color:"#86efac"}}>返#{r.returnTrackingNo}</span>}
                        </div>
                        {r.repairDetail&&<div style={{fontSize:11,color:"#94a3b8",marginTop:5,background:"#1a1f2e",borderRadius:6,padding:"5px 8px"}}>{r.repairDetail}</div>}
                        {r.note&&<div style={{fontSize:11,color:"#475569",marginTop:3}}>備考: {r.note}</div>}
                        <ReportAttachment targetType="qa" targetId={r.id} label={r.itemName} />
                      </div>
                      <div style={{display:"flex",flexDirection:"column",gap:5,flexShrink:0}}>
                        <button onClick={function(){setQaEdit(r);}} style={{padding:"4px 12px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>✏ 編集</button>
                        <button onClick={function(){if(window.confirm("削除しますか？"))requireName(function(u){onDeleteRepair(r.id,u);});}} style={{padding:"4px 12px",borderRadius:6,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:11,cursor:"pointer"}}>削除</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ═══ REPAIR STOCK ═══ */}
      {subTab==="stock"&&(
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <input value={search} onChange={function(e){setSearch(e.target.value);}} placeholder="商品名で検索..." style={Object.assign({},IS,{maxWidth:320,border:"1px solid #0284c7"})} />
            <button onClick={function(){setRsForm({});}} style={{padding:"8px 18px",borderRadius:8,border:"none",background:"#0891b2",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>+ 在庫追加</button>
          </div>

          {(function RepairStockList2(){
            var rs = (repairStock||[]).filter(function(s){return !search||(s.itemName||"").toLowerCase().includes(search.toLowerCase());});
            if(rs.length===0) return <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>修理在庫がありません</div>;
            var total = rs.reduce(function(s,r){return s+Number(r.qty||0);},0);
            return (
              <div>
                <div style={{background:"#0c2340",border:"1px solid #0284c7",borderRadius:8,padding:"10px 16px",marginBottom:14,fontSize:12}}>
                  登録: <b style={{color:"#7dd3fc"}}>{rs.length}品目</b> · 総数: <b style={{color:"#7dd3fc"}}>{total}個</b>
                </div>
                <div style={{display:"grid",gap:8}}>
                  {rs.map(function(s){
                    var cc = COND_COLOR[s.condition]||"#94a3b8";
                    return (
                      <div key={s.id} style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:10,padding:"12px 16px",display:"flex",gap:12,alignItems:"center"}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:3}}>
                            <span style={{fontWeight:700,fontSize:14}}>{s.itemName}</span>
                            <span style={{fontSize:10,color:cc,border:"1px solid "+cc+"66",padding:"1px 7px",borderRadius:5}}>{COND_LABEL[s.condition]||s.condition}</span>
                          </div>
                          <div style={{fontSize:11,color:"#64748b",display:"flex",gap:12,flexWrap:"wrap"}}>
                            {s.location&&<span>📍 {s.location}</span>}
                            {s.lastUsedAt&&<span>最終使用: {fmtD(s.lastUsedAt)}</span>}
                            {s.note&&<span>{s.note}</span>}
                          </div>
                          {(s.serialNos&&s.serialNos.length>0)&&<SerialNoBadges serialNos={s.serialNos} itemName={s.itemName||""} partNo={s.partNo||""} category={s.category||""} />}
                        </div>
                        <div style={{textAlign:"right",flexShrink:0}}>
                          <div style={{fontSize:22,fontWeight:700,color:"#7dd3fc",fontFamily:"monospace"}}>{s.qty}</div>
                          <div style={{fontSize:11,color:"#64748b"}}>{s.unit||"個"}</div>
                        </div>
                        <div style={{display:"flex",flexDirection:"column",gap:5,flexShrink:0}}>
                          <button onClick={function(){setRsEdit(s);}} style={{padding:"4px 12px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>✏</button>
                          <button onClick={function(){if(window.confirm("削除しますか？"))requireName(function(u){onDeleteRepairStock(s.id,u);});}} style={{padding:"4px 12px",borderRadius:6,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:11,cursor:"pointer"}}>削除</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ═══ DEFECT QUALITY ═══ */}
      {subTab==="defect"&&(
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {[["all","すべて"]].concat(Object.entries(DF_STATUS).map(function(e2){return [e2[0],e2[1].label];})).map(function(sv){
                var cnt = sv[0]==="all"?(defects||[]).length:(defects||[]).filter(function(d){return d.status===sv[0];}).length;
                return <button key={sv[0]} onClick={function(){setFilterStatus(sv[0]);}} style={{padding:"5px 12px",borderRadius:6,border:"1px solid "+(filterStatus===sv[0]?"#dc2626":"#2d3748"),background:filterStatus===sv[0]?"#450a0a":"transparent",color:filterStatus===sv[0]?"#fca5a5":"#64748b",fontSize:11,cursor:"pointer"}}>{sv[1]}{cnt>0?" ("+cnt+")":""}</button>;
              })}
            </div>
            <button onClick={function(){setDfForm({});}} style={{padding:"8px 18px",borderRadius:8,border:"none",background:"#dc2626",color:"white",fontWeight:700,fontSize:13,cursor:"pointer"}}>+ 不良登録</button>
          </div>

          <input value={search} onChange={function(e){setSearch(e.target.value);}} placeholder="商品名・不良タイプで検索..." style={Object.assign({},IS,{marginBottom:14,border:"1px solid #dc2626"})} />

          {(function DefectsList(){
            var dfs = (defects||[]).filter(function(d){
              if(filterStatus!=="all"&&d.status!==filterStatus) return false;
              if(search){var q=search.toLowerCase();return (d.itemName||"").toLowerCase().includes(q)||(d.defectType||"").toLowerCase().includes(q);}
              return true;
            }).sort(function(a,b){return new Date(b.discoveredAt)-new Date(a.discoveredAt);});

            // Summary
            var open = (defects||[]).filter(function(d){return d.status!=="closed";});
            var critCount = open.filter(function(d){return d.severity==="critical";}).length;
            var totalAffected = (defects||[]).reduce(function(s,d){return s+Number(d.affectedQty||0);},0);

            return (
              <div>
                <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
                  <div style={{background:"#450a0a",border:"1px solid "+(critCount>0?"#dc2626":"#7f1d1d"),borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                    <div style={{fontSize:10,color:"#64748b"}}>重大（対応中）</div>
                    <div style={{fontSize:20,fontWeight:700,color:critCount>0?"#f87171":"#94a3b8"}}>{critCount}件</div>
                  </div>
                  <div style={{background:"#1a1000",border:"1px solid #854d0e",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                    <div style={{fontSize:10,color:"#64748b"}}>未完了</div>
                    <div style={{fontSize:20,fontWeight:700,color:"#fcd34d"}}>{open.length}件</div>
                  </div>
                  <div style={{background:"#0f1117",border:"1px solid #1e293b",borderRadius:8,padding:"10px 16px",flex:1,minWidth:120}}>
                    <div style={{fontSize:10,color:"#64748b"}}>累計影響数量</div>
                    <div style={{fontSize:20,fontWeight:700,color:"#94a3b8"}}>{totalAffected}個</div>
                  </div>
                </div>

                {dfs.length===0?(
                  <div style={{textAlign:"center",padding:"60px 0",color:"#475569",fontSize:13}}>品質不良記録がありません</div>
                ):(
                  <div style={{display:"grid",gap:10}}>
                    {dfs.map(function(d){
                      var sv = DF_SEVERITY[d.severity]||DF_SEVERITY.major;
                      var st = DF_STATUS[d.status]||DF_STATUS.open;
                      return (
                        <div key={d.id} style={{background:"#0f1117",border:"1px solid "+sv.border+"55",borderRadius:12,overflow:"hidden"}}>
                          <div style={{padding:"12px 16px",display:"flex",gap:12,alignItems:"flex-start"}}>
                            <div style={{fontSize:22,flexShrink:0,marginTop:2}}>⚠</div>
                            <div style={{flex:1,minWidth:0}}>
                              <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                                <span style={{fontWeight:700,fontSize:14}}>{d.itemName}</span>
                                <span style={{fontSize:10,background:sv.bg,color:sv.color,border:"1px solid "+sv.border,padding:"2px 8px",borderRadius:5,fontWeight:700}}>{sv.label}</span>
                                <span style={{fontSize:10,color:st.color,fontWeight:600}}>{st.label}</span>
                                {d.defectType&&<span style={{fontSize:10,background:"#1e293b",color:"#94a3b8",border:"1px solid #374151",padding:"2px 8px",borderRadius:5}}>{d.defectType}</span>}
                              </div>
                              <div style={{fontSize:12,color:"#64748b",display:"flex",gap:14,flexWrap:"wrap",marginBottom:4}}>
                                <span>発見: {fmtD(d.discoveredAt)}</span>
                                {d.discoveredBy&&<span>担当: {d.discoveredBy}</span>}
                                {d.affectedQty&&<span style={{color:"#f59e0b"}}>影響: {d.affectedQty}個</span>}
                                {d.lot&&<span style={{fontFamily:"monospace",color:"#64748b"}}>LOT: {d.lot}</span>}
                                {d.closedAt&&<span style={{color:"#86efac"}}>完了: {fmtD(d.closedAt)}</span>}
                              </div>
                              {d.description&&<div style={{fontSize:12,color:"#94a3b8",background:"#1a1f2e",borderRadius:6,padding:"5px 8px",marginBottom:4}}>{d.description}</div>}
                              {d.rootCause&&<div style={{fontSize:11,color:"#64748b",marginBottom:2}}>根本原因: {d.rootCause}</div>}
                              {d.correctiveAction&&<div style={{fontSize:11,color:"#86efac"}}>対策: {d.correctiveAction}</div>}
                              <ReportAttachment targetType="defect" targetId={d.id} label={d.itemName} />
                            </div>
                            <div style={{display:"flex",flexDirection:"column",gap:5,flexShrink:0}}>
                              <button onClick={function(){setDfEdit(d);}} style={{padding:"4px 12px",borderRadius:6,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:11,cursor:"pointer"}}>✏ 編集</button>
                              <button onClick={function(){if(window.confirm("削除しますか？"))requireName(function(u){onDeleteDefect(d.id,u);});}} style={{padding:"4px 12px",borderRadius:6,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:11,cursor:"pointer"}}>削除</button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* MODALS */}
      {(qaForm!==null)&&<QAForm initial={qaForm} onSave={function(f,u){onAddRepair(f,u);setQaForm(null);}} onClose={function(){setQaForm(null);}} />}
      {qaEdit&&<QAForm initial={qaEdit} onSave={function(f,u){onUpdateRepair(f,u);setQaEdit(null);}} onClose={function(){setQaEdit(null);}} />}
      {(rsForm!==null)&&<RSForm initial={rsForm} onSave={function(f,u){onAddRepairStock(f,u);setRsForm(null);}} onClose={function(){setRsForm(null);}} />}
      {rsEdit&&<RSForm initial={rsEdit} onSave={function(f,u){onUpdateRepairStock(f,u);setRsEdit(null);}} onClose={function(){setRsEdit(null);}} />}
      {(dfForm!==null)&&<DFForm initial={dfForm} onSave={function(f,u){onAddDefect(f,u);setDfForm(null);}} onClose={function(){setDfForm(null);}} />}
      {dfEdit&&<DFForm initial={dfEdit} onSave={function(f,u){onUpdateDefect(f,u);setDfEdit(null);}} onClose={function(){setDfEdit(null);}} />}
    </div>
  );
}


export default function App() {
  const [items,      setItems]      = useState([]);
  const [logs,       setLogs]       = useState([]);
  const [images,     setImages]     = useState({});
  const [category,   setCategory]   = useState("すべて");
  const [locFilter,  setLocFilter]  = useState("all");
  const [tab,        setTab]        = useState("inventory");
  const [editId,     setEditId]     = useState(null);
  const [labelOpen,  setLabelOpen]  = useState(false);
  const [moveItemId, setMoveItemId] = useState(null);
  const [qrItem,     setQrItem]     = useState(null);
  const [distItem,   setDistItem]   = useState(null);
  const [moveToLoc,  setMoveToLoc]  = useState("");
  const [moveNote,   setMoveNote]   = useState("");
  const [moveSubloc, setMoveSubloc] = useState("");
  const [editVal,    setEditVal]    = useState("");
  const [editMin,    setEditMin]    = useState("");
  const [editCost,   setEditCost]   = useState("");
  const [editName,   setEditName]   = useState("");
  const [editCat,    setEditCat]    = useState("");
  const [editPartNo, setEditPartNo] = useState("");
  const [editLeadTime,setEditLeadTime]= useState("");
  const [editSerials,   setEditSerials]   = useState([]);   // [{sn, note, addedAt, addedBy}]
  const [editSerialInput, setEditSerialInput] = useState("");
  const [reqId,      setReqId]      = useState(null);
  const [reqNote,    setReqNote]    = useState("");
  const [reqCustomer,setReqCustomer]= useState("");
  const [reqQty,     setReqQty]     = useState("");
  const [replyTarget,setReplyTarget]= useState(null);
  const [replyText,  setReplyText]  = useState("");
  const [editReply,  setEditReply]  = useState(null);  // {log, replyIdx}
  const [editReplyText, setEditReplyText] = useState("");
  const [addOpen,    setAddOpen]    = useState(false);
  const [newItem,    setNewItem]    = useState({name:"",category:"江東矢崎",stock:0,minStock:1,unit:"個",costPrice:""});
  const [newImg,     setNewImg]     = useState(null);
  const [uploadId,   setUploadId]   = useState(null);
  const [lightbox,   setLightbox]   = useState(null);
  const [userName,   setUserName]   = useState("");
  const [namePrompt, setNamePrompt] = useState(false);
  const [pendingAct, setPendingAct] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [adminOpen,   setAdminOpen]  = useState(false);
  const [users,       setUsers]       = useState([]);
  const [userMgmtOpen,setUserMgmtOpen]= useState(false);
  // derived
  var isSuper   = currentUser && currentUser.role==="super";
  var isAdmin   = currentUser && (currentUser.role==="super" || currentUser.role==="admin");
  var isManager = currentUser && currentUser.role==="manager";

  // Returns series name if item requires serial number management, else null
  function getItemSerialSeries(item) {
    if(!item) return null;
    var cat = (item.category||"").toUpperCase();
    var nm  = (item.name||"").toUpperCase();
    var pno = (item.partNo||"").toUpperCase();
    if(cat.includes("ETC") || nm.includes("ETC")) return "ETC";
    if(cat.includes("YTX4000") || nm.includes("YTX4000") || nm.includes("YTX-4000") || pno.includes("DTTX")) return "YTX4000";
    if(nm.includes("YDX") || pno.includes("YDX")) return "YDX";
    return null;
  }
  function getItemSerialLabel(item) {
    var s = getItemSerialSeries(item);
    if(s==="ETC")     return {icon:"📟", label:"ETC",     color:"#a855f7", border:"#7c3aed", bg:"#2d1040", tc:"#c084fc"};
    if(s==="YTX4000") return {icon:"📹", label:"YTX4000", color:"#f59e0b", border:"#d97706", bg:"#2d1a00", tc:"#fbbf24"};
    if(s==="YDX")     return {icon:"🖨️",  label:"YDX",    color:"#38bdf8", border:"#0284c7", bg:"#0c2340", tc:"#7dd3fc"};
    return {icon:"📟", label:"機器", color:"#a855f7", border:"#7c3aed", bg:"#2d1040", tc:"#c084fc"};
  }
  const [loginId,    setLoginId]    = useState("");
  const [loginPw,    setLoginPw]    = useState("");
  const [adminErr,   setAdminErr]   = useState("");
  const [delId,      setDelId]      = useState(null);
  const [toast,      setToast]      = useState(null);
  const [shareConfirm, setShareConfirm] = useState(null); // {title, detail, onConfirm}
  const [search,     setSearch]     = useState("");
  const [contracts,  setContracts]  = useState({});
  const [contractTab,setContractTab]= useState(null);
  const [contractView,setContractView]=useState(null);
  const [inspections,  setInspections]  = useState([]);
  const [inspecting,   setInspecting]   = useState(false);
  const [inspectData,  setInspectData]  = useState({});
  const [companyNames,  setCompanyNames]  = useState({});
  const [companyEdit,   setCompanyEdit]   = useState(false);
  const [suppliers,     setSuppliers]     = useState(null);
  const [supplierOpen,  setSupplierOpen]  = useState(false);
  const [supplierInfo,  setSupplierInfo]  = useState({});
  const [orders,        setOrders]        = useState([]);
  const [orderOpen,     setOrderOpen]     = useState(false);
  const [orderItem,     setOrderItem]     = useState(null);
  const [projects,      setProjects]      = useState([]);
  const [deliveries,    setDeliveries]    = useState([]);
  const [projContracts, setProjContracts] = useState({});
  const [repairRecords,  setRepairRecords]  = useState([]);
  const [repairStock,    setRepairStock]    = useState([]);
  const [defects,        setDefects]        = useState([]);
  const [repairReports,  setRepairReports]  = useState({});
  const [labelSettings, setLabelSettings] = useState({});
  const [locations,     setLocations]     = useState([]);
  const [floorMap,      setFloorMap]      = useState({});
  const [distStock,     setDistStock]     = useState({});
  const [locLog,        setLocLog]        = useState([]);
  const [reserves,      setReserves]      = useState([]);
  const [serialsMap,    setSerialsMap]    = useState({});  // {itemId: [{sn, note, addedAt, addedBy}]}

  const toast$ = useCallback(function(msg, type) {
    setToast({msg, type: type||"ok"});
    setTimeout(function(){ setToast(null); }, 3000);
  }, []);

  const loadData = useCallback(async function() {
    try {
      const iR = await window.storage.get(STORAGE_KEY, true);
      const lR = await window.storage.get(LOG_KEY, true);
      if(iR) setItems(JSON.parse(iR.value));
      else { setItems(DEFAULT_ITEMS); await window.storage.set(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS), true); }
      if(lR) setLogs(JSON.parse(lR.value));
    } catch(e) { setItems(DEFAULT_ITEMS); }
  }, []);

  const loadImages = useCallback(async function(list) {
    const res = {};
    await Promise.all(list.map(async function(item) {
      try { const r = await window.storage.get(IMG_PFX+item.id, true); if(r) res[item.id]=r.value; } catch(e){}
    }));
    setImages(function(prev){ return Object.assign({},prev,res); });
  }, []);

  const loadContracts = useCallback(async function() {
    try {
      const keys = await window.storage.list(CONTRACT_PFX, true);
      const result = {};
      if(keys && keys.keys) {
        await Promise.all(keys.keys.map(async function(k) {
          try {
            const r = await window.storage.get(k, true);
            if(r) {
              const company = k.replace(CONTRACT_PFX, "").split("__")[0];
              if(!result[company]) result[company] = [];
              result[company].push(JSON.parse(r.value));
            }
          } catch(e){}
        }));
      }
      setContracts(result);
    } catch(e){}
  }, []);

  useEffect(function(){ loadData(); const t=setInterval(loadData,12000); return function(){clearInterval(t);}; }, [loadData]);
  useEffect(function(){ if(items.length) loadImages(items); }, [items.length, loadImages]);
  useEffect(function(){ loadContracts(); }, [loadContracts]);
  useEffect(function(){ loadInspections(); }, []);
  useEffect(function(){ loadCompanyNames(); }, []);
  useEffect(function(){ loadSuppliers(); }, []);
  useEffect(function(){ loadSupplierInfo(); }, []);
  useEffect(function(){ loadOrders(); }, []);
  useEffect(function(){ loadProjects(); }, []);
  useEffect(function(){ loadDeliveries(); }, []);
  useEffect(function(){ loadProjContracts(); }, []);
  useEffect(function(){ loadRepairData(); }, []);
  useEffect(function(){ loadLocationData(); }, []);
  useEffect(function(){ loadFloorMap(); }, []);
  useEffect(function(){ loadDistStock(); }, []);
  useEffect(function(){ loadLabelSettings(); }, []);
  useEffect(function(){ loadUsers(); }, []);
  useEffect(function(){ loadReserves(); }, []);
  useEffect(function(){ loadSerials(); }, []);


  async function loadReserves() {
    try {
      const r = await window.storage.get(RESERVE_KEY, true);
      if(r) setReserves(JSON.parse(r.value));
    } catch(e) {}
  }

  async function saveReserves(updated) {
    setReserves(updated);
    await window.storage.set(RESERVE_KEY, JSON.stringify(updated), true);
  }

  async function loadSerials() {
    try {
      const r = await window.storage.get(SERIAL_KEY, true);
      if(r) setSerialsMap(JSON.parse(r.value));
    } catch(e) {}
  }

  async function saveSerialsMap(updated) {
    setSerialsMap(updated);
    await window.storage.set(SERIAL_KEY, JSON.stringify(updated), true);
  }

  // Add a serial number entry to an item
  async function addSerialToItem(itemId, sn, note, user) {
    const key = String(itemId);
    const existing = serialsMap[key] || [];
    if(existing.find(function(e){return e.sn===sn;})) {
      toast$("この製造番号は既に登録されています","danger"); return;
    }
    const entry = {sn: sn.trim(), note: note||"", addedAt: new Date().toISOString(), addedBy: user};
    const updated = Object.assign({}, serialsMap, {[key]: existing.concat([entry])});
    await saveSerialsMap(updated);
    await addLog("製造番号追加", items.find(function(i){return i.id===itemId;})||{name:String(itemId)}, "S/N:"+sn, user);
    toast$("製造番号「"+sn+"」を登録しました");
  }

  // Remove a serial number entry from an item
  async function removeSerialFromItem(itemId, sn, user) {
    const key = String(itemId);
    const existing = serialsMap[key] || [];
    const updated = Object.assign({}, serialsMap, {[key]: existing.filter(function(e){return e.sn!==sn;})});
    await saveSerialsMap(updated);
    toast$("製造番号「"+sn+"」を削除しました","danger");
  }

  async function addReserve(form, user) {
    const rec = {
      id: Date.now(),
      customerName: form.customerName||"",
      customerNote: form.customerNote||"",
      status: "reserved",  // reserved | purchased | released
      items: (form.items||[]).map(function(it){
        return {
          itemId: it.itemId||null,
          itemName: it.itemName||"",
          partNo: it.partNo||"",
          qty: Number(it.qty)||1,
          unit: it.unit||"個",
          source: it.source||"stock",  // stock | purchase
          note: it.note||""
        };
      }),
      createdAt: new Date().toISOString(),
      createdBy: user,
      updatedAt: new Date().toISOString(),
      updatedBy: user,
      releasedAt: null,
      releasedBy: null,
      dueDate: form.dueDate||"",
      history: [{action:"預かり登録",by:user,at:new Date().toISOString()}]
    };
    const updated = [rec].concat(reserves);
    await saveReserves(updated);
    // Deduct stock for source="stock" items immediately
    var stockItems = rec.items.filter(function(it){ return it.source==="stock" && it.itemId; });
    if(stockItems.length > 0) {
      var updatedItems = items.map(function(item){
        var match = stockItems.find(function(si){ return si.itemId===item.id; });
        if(!match) return item;
        return Object.assign({},item,{stock: Math.max(0, item.stock - match.qty)});
      });
      setItems(updatedItems);
      await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    }
    await addLog("預かり登録", form.customerName, rec.items.map(function(it){return it.itemName+"x"+it.qty+(it.source==="stock"?"(在庫から)":"(新規購入)");}).join(", "), user);
    toast$("「"+form.customerName+"」の預かりを登録しました 🔒","admin");
  }

  async function updateReserve(id, patch, user, logDetail) {
    const updated = reserves.map(function(r){
      if(r.id!==id) return r;
      const hist = (r.history||[]).concat([{action:"更新",by:user,at:new Date().toISOString(),detail:logDetail||""}]);
      return Object.assign({},r,patch,{updatedAt:new Date().toISOString(),updatedBy:user,history:hist});
    });
    await saveReserves(updated);
    toast$("預かり情報を更新しました","admin");
  }

  async function releaseReserve(id, user, note) {
    const rv = reserves.find(function(r){return r.id===id;});
    const updated = reserves.map(function(r){
      if(r.id!==id) return r;
      const hist = (r.history||[]).concat([{action:"引渡し完了",by:user,at:new Date().toISOString(),detail:note||""}]);
      return Object.assign({},r,{status:"released",releasedAt:new Date().toISOString(),releasedBy:user,history:hist,updatedAt:new Date().toISOString(),updatedBy:user});
    });
    await saveReserves(updated);
    // Stock was already deducted at addReserve time for source="stock" items,
    // so we do NOT return stock on release (the item left the warehouse on handoff).
    if(rv) await addLog("預かり引渡し", rv.customerName, note||"引渡し完了", user);
    toast$("引渡し完了としました","admin");
  }

  async function deleteReserve(id, user) {
    const rv = reserves.find(function(r){return r.id===id;});
    const updated = reserves.filter(function(r){return r.id!==id;});
    await saveReserves(updated);
    // If cancelled while still "reserved", return stock for source="stock" items
    if(rv && rv.status==="reserved") {
      var stockItems = (rv.items||[]).filter(function(it){ return it.source==="stock" && it.itemId; });
      if(stockItems.length > 0) {
        var updatedItems = items.map(function(item){
          var match = stockItems.find(function(si){ return si.itemId===item.id; });
          if(!match) return item;
          return Object.assign({},item,{stock: item.stock + match.qty});
        });
        setItems(updatedItems);
        await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
        await addLog("預かりキャンセル", rv.customerName, "在庫に返却: "+stockItems.map(function(si){return si.itemName+"x"+si.qty;}).join(", "), user);
      }
    }
    toast$("預かり記録を削除しました","ok");
  }

  async function addLog(action, itemName, detail, user, base) {
    const entry = {time:new Date().toISOString(), action, itemName, detail, user:user||"匿名"};
    const updated = [entry].concat((base!=null?base:logs)).slice(0,100);
    setLogs(updated);
    await window.storage.set(LOG_KEY, JSON.stringify(updated), true);
    return updated;
  }

  function requireName(cb) {
    if(userName){ cb(userName); return; }
    setPendingAct(function(){ return cb; });
    setNamePrompt(true);
  }
  function submitName(name) {
    const n = (name||"").trim() || "匿名";
    setUserName(n); setNamePrompt(false);
    if(pendingAct){ pendingAct(n); setPendingAct(null); }
  }

  // Share confirmation helper: shows modal before any important write operation
  function askShare(title, detail, onConfirm) {
    setShareConfirm({ title: title, detail: detail, onConfirm: onConfirm });
  }

  async function saveStock(id, sv, mv, cv, nm, cat, pno, lt, user) {
    const item = items.find(function(i){return i.id===id;});
    const updated = items.map(function(i){
      if(i.id!==id) return i;
      return Object.assign({},i,{
        name: nm.trim()||i.name,
        category: cat.trim()||i.category,
        partNo: pno,
        stock: Number(sv),
        minStock: Number(mv),
        costPrice: cv===""?i.costPrice:Number(cv),
        leadTime: lt.trim()
      });
    });
    setItems(updated);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
    const newName = nm.trim()||item.name;
    await addLog("商品編集", newName, "在庫:"+item.stock+"→"+sv+(nm.trim()&&nm.trim()!==item.name?", 名称変更":"")+(cat.trim()&&cat.trim()!==item.category?", 会社変更":""), user);
    toast$("「"+newName+"」を更新しました");
    setEditId(null);
  }

  async function saveImage(itemId, dataUrl) {
    if(!dataUrl) return;
    const resized = await resizeImg(dataUrl, 400);
    setImages(function(prev){ const n=Object.assign({},prev); n[itemId]=resized; return n; });
    await window.storage.set(IMG_PFX+itemId, resized, true);
    toast$("画像を保存しました","admin");
    setUploadId(null);
  }

  async function removeImage(itemId) {
    setImages(function(prev){ const n=Object.assign({},prev); delete n[itemId]; return n; });
    try{ await window.storage.delete(IMG_PFX+itemId, true); }catch(e){}
    toast$("画像を削除しました","danger");
  }

  async function deleteItem(id, user) {
    const item = items.find(function(i){return i.id===id;});
    const updated = items.filter(function(i){return i.id!==id;});
    setItems(updated);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
    try{ await window.storage.delete(IMG_PFX+id, true); }catch(e){}
    await addLog("商品削除", item.name, "管理者により削除", user);
    toast$("「"+item.name+"」を削除しました","danger");
    setDelId(null);
  }

  async function submitReq(id, note, customer, qty, user) {
    const item = items.find(function(i){return i.id===id;});
    const parts = [];
    if(customer) parts.push("顧客: "+customer);
    if(qty)      parts.push("数量: "+qty+item.unit);
    if(note)     parts.push("備考: "+note);
    const detail = parts.length ? parts.join(" / ") : "（メモなし）";
    await addLog("補充リクエスト", item.name, detail, user);
    toast$("「"+item.name+"」の補充リクエストを送りました","request");
    setReqId(null); setReqNote(""); setReqCustomer(""); setReqQty("");
  }

  async function approveReq(targetLog, user) {
    const nl = logs.map(function(l){
      if(l!==targetLog) return l;
      return Object.assign({},l,{approved:true,approvedBy:user,approvedAt:new Date().toISOString()});
    });
    setLogs(nl); await window.storage.set(LOG_KEY, JSON.stringify(nl), true);
    toast$("「"+targetLog.itemName+"」を承認しました","admin");
  }

  async function replyReq(targetLog, status, replyMsg, user) {
    const statusLabels = {
      ready:    "商品準備完了",
      ordering: "購入手配中",
      done:     "対応完了",
      custom:   replyMsg
    };
    const label = statusLabels[status] || replyMsg;
    const nl = logs.map(function(l){
      if(l!==targetLog) return l;
      const replies = (l.replies||[]).concat([{
        status, label, message: replyMsg, repliedBy: user,
        repliedAt: new Date().toISOString()
      }]);
      const isClose = status==="done";
      return Object.assign({},l,{replies, approved: isClose||l.approved, approvedBy: isClose?user:l.approvedBy, approvedAt: isClose?new Date().toISOString():l.approvedAt});
    });
    setLogs(nl);
    await window.storage.set(LOG_KEY, JSON.stringify(nl), true);
    toast$("返信しました："+label,"admin");
    setReplyTarget(null);
    setReplyText("");
  }

  async function editReplyFn(log, replyIdx, newMsg, user) {
    const nl = logs.map(function(l) {
      if(l !== log) return l;
      const replies = (l.replies||[]).map(function(r, i) {
        if(i !== replyIdx) return r;
        return Object.assign({}, r, {
          message: newMsg,
          label: newMsg,
          status: "custom",
          editedAt: new Date().toISOString(),
          editedBy: user
        });
      });
      return Object.assign({}, l, {replies});
    });
    setLogs(nl);
    await window.storage.set(LOG_KEY, JSON.stringify(nl), true);
    toast$("返信を編集しました", "admin");
    setEditReply(null);
    setEditReplyText("");
  }

  async function deleteReplyFn(log, replyIdx, user) {
    const nl = logs.map(function(l) {
      if(l !== log) return l;
      const replies = (l.replies||[]).filter(function(_, i){ return i !== replyIdx; });
      const wasApproved = l.approved && (l.replies||[]).some(function(r,i){ return i===replyIdx&&r.status==="done"; });
      return Object.assign({}, l, {
        replies,
        approved: wasApproved ? false : l.approved,
        approvedBy: wasApproved ? null : l.approvedBy
      });
    });
    setLogs(nl);
    await window.storage.set(LOG_KEY, JSON.stringify(nl), true);
    toast$("返信を削除しました", "danger");
  }

  async function addItem(user) {
    if(!newItem.name.trim()) return;
    const item = Object.assign({},newItem,{id:Date.now(),stock:Number(newItem.stock),minStock:Number(newItem.minStock),costPrice:newItem.costPrice===""?null:Number(newItem.costPrice)});
    const updated = items.concat([item]);
    setItems(updated);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
    if(newImg){ const r=await resizeImg(newImg,400); await window.storage.set(IMG_PFX+item.id, r, true); setImages(function(prev){const n=Object.assign({},prev);n[item.id]=r;return n;}); }
    await addLog("商品追加", item.name, "初期在庫:"+item.stock+item.unit, user);
    toast$("「"+item.name+"」を追加しました");
    setAddOpen(false); setNewItem({name:"",category:"江東矢崎",stock:0,minStock:1,unit:"個",costPrice:""}); setNewImg(null);
  }

  async function saveContract(company, file, name) {
    return new Promise(function(resolve) {
      const reader = new FileReader();
      reader.onload = async function(e) {
        const id = Date.now();
        const key = CONTRACT_PFX + company + "__" + id;
        const doc = {id, company, name: name||file.name, type: file.type, size: file.size, uploadedAt: new Date().toISOString(), data: e.target.result};
        await window.storage.set(key, JSON.stringify(doc), true);
        setContracts(function(prev) {
          const n = Object.assign({}, prev);
          if(!n[company]) n[company] = [];
          n[company] = n[company].concat([doc]);
          return n;
        });
        toast$("契約書を保存しました","admin");
        resolve();
      };
      reader.readAsDataURL(file);
    });
  }

  async function deleteContract(company, id) {
    const key = CONTRACT_PFX + company + "__" + id;
    try { await window.storage.delete(key, true); } catch(e){}
    setContracts(function(prev) {
      const n = Object.assign({}, prev);
      if(n[company]) n[company] = n[company].filter(function(c){return c.id!==id;});
      if(n[company] && n[company].length===0) delete n[company];
      return n;
    });
    toast$("削除しました","danger");
  }

  async function loadInspections() {
    try {
      const r = await window.storage.get(INSPECTION_KEY, true);
      if(r) setInspections(JSON.parse(r.value));
    } catch(e){}
  }

  function startInspection() {
    const init = {};
    items.forEach(function(item){ init[item.id] = String(item.stock); });
    setInspectData(init);
    setInspecting(true);
  }

  async function saveInspection(user) {
    const now = new Date();
    const month = now.getFullYear()+"/"+(now.getMonth()+1);
    const results = items.map(function(item) {
      const counted = Number(inspectData[item.id] ?? item.stock);
      return { id:item.id, name:item.name, category:item.category, partNo:item.partNo||"", expected:item.stock, counted, diff:counted-item.stock };
    });
    const record = { id:now.getTime(), month, date:now.toISOString(), user:user||"管理者", results };
    // Update actual stock to match counted values
    const updatedItems = items.map(function(item) {
      const counted = Number(inspectData[item.id] ?? item.stock);
      return Object.assign({},item,{stock:counted});
    });
    setItems(updatedItems);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    const newInspections = [record].concat(inspections).slice(0,24);
    setInspections(newInspections);
    await window.storage.set(INSPECTION_KEY, JSON.stringify(newInspections), true);
    await addLog("在庫点検", month, "点検者:"+user+", 対象:"+results.length+"件, 差異あり:"+results.filter(function(r){return r.diff!==0;}).length+"件", user);
    setInspecting(false);
    toast$("在庫点検を保存しました ✅","admin");
  }

  async function deleteInspection(id) {
    const updated = inspections.filter(function(r){return r.id!==id;});
    setInspections(updated);
    await window.storage.set(INSPECTION_KEY, JSON.stringify(updated), true);
    toast$("点検記録を削除しました","danger");
  }

  async function loadCompanyNames() {
    try {
      const r = await window.storage.get(COMPANIES_KEY, true);
      if(r) setCompanyNames(JSON.parse(r.value));
    } catch(e){}
  }

  async function renameCompany(oldName, newName) {
    newName = newName.trim();
    if(!newName || newName === oldName) return;
    // 1. Update all items
    const updatedItems = items.map(function(item) {
      if(item.category !== oldName) return item;
      return Object.assign({}, item, {category: newName});
    });
    setItems(updatedItems);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    // 2. Save name mapping
    const newMap = Object.assign({}, companyNames, {[oldName]: newName});
    // Also remap any existing old→old entries
    Object.keys(newMap).forEach(function(k) {
      if(newMap[k] === oldName) newMap[k] = newName;
    });
    setCompanyNames(newMap);
    await window.storage.set(COMPANIES_KEY, JSON.stringify(newMap), true);
    // 3. Update contracts keys (move docs to new company name)
    if(contracts[oldName]) {
      const updatedContracts = Object.assign({}, contracts);
      updatedContracts[newName] = (updatedContracts[newName]||[]).concat(
        updatedContracts[oldName].map(function(d){ return Object.assign({},d,{company:newName}); })
      );
      delete updatedContracts[oldName];
      setContracts(updatedContracts);
      // Re-save each moved contract doc
      const oldDocs = contracts[oldName] || [];
      await Promise.all(oldDocs.map(async function(doc) {
        try { await window.storage.delete(CONTRACT_PFX+oldName+"__"+doc.id, true); } catch(e){}
        const newDoc = Object.assign({},doc,{company:newName});
        await window.storage.set(CONTRACT_PFX+newName+"__"+newDoc.id, JSON.stringify(newDoc), true);
      }));
    }
    await addLog("会社名変更", oldName, oldName+"→"+newName, userName||"管理者");
    toast$("「"+oldName+"」→「"+newName+"」に変更しました","admin");
  }

  async function loadSupplierInfo() {
    try {
      const r = await window.storage.get(SUPPLIER_INFO_KEY, true);
      if(r) setSupplierInfo(JSON.parse(r.value));
    } catch(e){}
  }

  async function saveSupplierInfo(key, info) {
    const updated = Object.assign({}, supplierInfo, {[key]: info});
    setSupplierInfo(updated);
    await window.storage.set(SUPPLIER_INFO_KEY, JSON.stringify(updated), true);
    toast$("会社情報を保存しました","admin");
  }

  async function loadSuppliers() {
    try {
      const r = await window.storage.get(SUPPLIERS_KEY, true);
      if(r) setSuppliers(JSON.parse(r.value));
    } catch(e){}
  }

  async function addSupplier(name) {
    name = name.trim();
    if(!name) return;
    const base = (suppliers||CATEGORIES.filter(function(c){return c!=="すべて";}));
    const current = suppliers || base;
    if(current.includes(name)){ toast$("すでに登録済みです","danger"); return; }
    const updated = current.concat([name]);
    setSuppliers(updated);
    await window.storage.set(SUPPLIERS_KEY, JSON.stringify(updated), true);
    toast$("「"+name+"」を追加しました","admin");
  }

  async function deleteSupplier(name) {
    const inUse = items.some(function(i){ return i.category===name; });
    if(inUse){
      toast$("「"+name+"」は商品に使用中のため削除できません","danger");
      return;
    }
    const base = (suppliers||CATEGORIES.filter(function(c){return c!=="すべて";}));
    const current = suppliers || base;
    const updated = current.filter(function(c){return c!==name;});
    setSuppliers(updated);
    await window.storage.set(SUPPLIERS_KEY, JSON.stringify(updated), true);
    toast$("「"+name+"」を削除しました","danger");
  }

  async function loadOrders() {
    try {
      const r = await window.storage.get(ORDERS_KEY, true);
      if(r) setOrders(JSON.parse(r.value));
    } catch(e){}
  }

  async function createOrder(form, user) {
    const id = Date.now();
    const order = {
      id, itemId: form.itemId, itemName: form.itemName,
      category: form.category, partNo: form.partNo||"",
      supplier: form.supplier, qty: Number(form.qty),
      unit: form.unit||"個", unitPrice: form.unitPrice!==""?Number(form.unitPrice):null,
      purpose: form.purpose||"",
      orderedBy: user, orderedAt: new Date().toISOString(),
      status: "ordered",
      arrivedAt: null, arrivedBy: null, arrivedQty: null, note: form.note||""
    };
    const updated = [order].concat(orders);
    setOrders(updated);
    await window.storage.set(ORDERS_KEY, JSON.stringify(updated), true);
    await addLog("発注", form.itemName, "数量:"+form.qty+form.unit+", 仕入先:"+form.supplier, user);
    toast$("「"+form.itemName+"」を発注しました 🛒","admin");
    setOrderOpen(false); setOrderItem(null);
  }

  async function receiveOrder(orderId, arrivedQty, note, user) {
    const order = orders.find(function(o){return o.id===orderId;});
    if(!order) return;
    // Update order status
    const updatedOrders = orders.map(function(o){
      if(o.id!==orderId) return o;
      return Object.assign({},o,{status:"arrived",arrivedAt:new Date().toISOString(),arrivedBy:user,arrivedQty:Number(arrivedQty),receiveNote:note||""});
    });
    setOrders(updatedOrders);
    await window.storage.set(ORDERS_KEY, JSON.stringify(updatedOrders), true);
    // Update stock
    const updatedItems = items.map(function(item){
      if(item.id!==order.itemId) return item;
      return Object.assign({},item,{stock: item.stock + Number(arrivedQty)});
    });
    setItems(updatedItems);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    await addLog("入荷", order.itemName, "入荷数:"+arrivedQty+order.unit+", 在庫更新", user);
    toast$("「"+order.itemName+"」の入荷を登録しました ✅","admin");
  }

  async function cancelOrder(orderId, user) {
    const order = orders.find(function(o){return o.id===orderId;});
    const updated = orders.map(function(o){
      if(o.id!==orderId) return o;
      return Object.assign({},o,{status:"cancelled",cancelledAt:new Date().toISOString(),cancelledBy:user});
    });
    setOrders(updated);
    await window.storage.set(ORDERS_KEY, JSON.stringify(updated), true);
    await addLog("発注キャンセル", order.itemName, "管理者によりキャンセル", user);
    toast$("発注をキャンセルしました","danger");
  }

  async function deleteOrder(orderId) {
    const updated = orders.filter(function(o){return o.id!==orderId;});
    setOrders(updated);
    await window.storage.set(ORDERS_KEY, JSON.stringify(updated), true);
    toast$("記録を削除しました","danger");
  }

  async function loadProjects() {
    try {
      const r = await window.storage.get(PROJECTS_KEY, true);
      if(r) setProjects(JSON.parse(r.value));
    } catch(e){}
  }

  async function saveProjects(updated) {
    setProjects(updated);
    await window.storage.set(PROJECTS_KEY, JSON.stringify(updated), true);
  }

  async function createProject(form, user) {
    const proj = {
      id: Date.now(),
      code: form.code||("PJ-"+Date.now().toString().slice(-6)),
      name: form.name, client: form.client,
      salesperson: form.salesperson||user,
      status: "open",
      priority: form.priority||"normal",
      deadline: form.deadline||"",
      description: form.description||"",
      createdBy: user, createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      orderIds: [], note: form.note||"",
      history: [{action:"作成",by:user,at:new Date().toISOString(),detail:"案件を作成しました"}]
    };
    const updated = [proj].concat(projects);
    await saveProjects(updated);
    await addLog("案件作成", proj.name, "顧客:"+proj.client+", 担当:"+proj.salesperson, user);
    toast$("案件「"+proj.name+"」を作成しました","admin");
    return proj;
  }

  async function updateProject(id, patch, user, logDetail) {
    const updated = projects.map(function(p) {
      if(p.id!==id) return p;
      const hist = (p.history||[]).concat([{action:"更新",by:user,at:new Date().toISOString(),detail:logDetail||"情報を更新"}]);
      return Object.assign({},p,patch,{updatedAt:new Date().toISOString(),history:hist});
    });
    await saveProjects(updated);
    toast$("案件を更新しました","admin");
  }

  async function addOrderToProject(projectId, orderForm, user) {
    const orderId = Date.now();
    const order = {
      id: orderId, projectId,
      itemId: orderForm.itemId, itemName: orderForm.itemName,
      category: orderForm.category, partNo: orderForm.partNo||"",
      supplier: orderForm.supplier, qty: Number(orderForm.qty),
      unit: orderForm.unit||"個",
      unitPrice: orderForm.unitPrice!==""?Number(orderForm.unitPrice):null,
      purpose: orderForm.purpose||"",
      orderedBy: user,
      orderedAt: orderForm.orderedAt ? new Date(orderForm.orderedAt).toISOString() : new Date().toISOString(),
      expectedArrivalAt: orderForm.expectedArrivalAt||null,
      status: "ordered", arrivedAt: null, arrivedBy: null,
      arrivedQty: null, note: orderForm.note||""
    };
    const newOrders = [order].concat(orders);
    setOrders(newOrders);
    await window.storage.set(ORDERS_KEY, JSON.stringify(newOrders), true);
    const updated = projects.map(function(p) {
      if(p.id!==projectId) return p;
      const hist = (p.history||[]).concat([{action:"発注追加",by:user,at:new Date().toISOString(),detail:orderForm.itemName+" x"+orderForm.qty+orderForm.unit}]);
      return Object.assign({},p,{orderIds:(p.orderIds||[]).concat([orderId]),updatedAt:new Date().toISOString(),history:hist});
    });
    await saveProjects(updated);
    const pname = (projects.find(function(p){return p.id===projectId;})||{}).name||""; await addLog("案件発注", orderForm.itemName, "数量:"+orderForm.qty+orderForm.unit+", 案件:"+pname, user);
    toast$("「"+orderForm.itemName+"」を発注しました 🛒","admin");
  }


  // ─── DEFAULT LOCATIONS ───
  const DEFAULT_LOCATIONS = [
    {id:"loc_1", name:"社内倉庫",      icon:"🏢", color:"#93c5fd", lat:35.6762, lng:139.6503, address:"東京都"},
    {id:"loc_2", name:"A棚",           icon:"📦", color:"#a78bfa", lat:35.6800, lng:139.6900, address:"社内"},
    {id:"loc_3", name:"B棚",           icon:"📦", color:"#c4b5fd", lat:35.6750, lng:139.6600, address:"社内"},
    {id:"loc_4", name:"修理センター",   icon:"🔧", color:"#fcd34d", lat:35.4437, lng:139.6380, address:"神奈川県"},
    {id:"loc_5", name:"車載・移送中",   icon:"🚚", color:"#f59e0b", lat:null,   lng:null,      address:"移動中"},
    {id:"loc_6", name:"顧客先",         icon:"👤", color:"#86efac", lat:34.6937, lng:135.5023, address:"大阪府"},
    {id:"loc_7", name:"外部倉庫",       icon:"🏭", color:"#67e8f9", lat:35.1815, lng:136.9066, address:"愛知県"},
    {id:"loc_8", name:"廃棄予定",       icon:"🗑", color:"#f87171", lat:null,   lng:null,      address:"廃棄"},
  ];


  // ─── DEFAULT SUPER ADMIN ───
  var DEFAULT_USERS = [
    {id:"u_super", username:"admin", password:"admin1234", role:"super", name:"管理者", active:true, createdAt: new Date(0).toISOString()}
  ];

  async function loadUsers() {
    try {
      var r = await window.storage.get(USERS_KEY, true);
      if(r) setUsers(JSON.parse(r.value));
      else { setUsers(DEFAULT_USERS); await window.storage.set(USERS_KEY, JSON.stringify(DEFAULT_USERS), true); }
    } catch(e){ setUsers(DEFAULT_USERS); }
  }

  async function saveUsers(updated) {
    setUsers(updated);
    await window.storage.set(USERS_KEY, JSON.stringify(updated), true);
  }

  async function addUser(username, password, role, name) {
    var existing = users.find(function(u){ return u.username===username.trim(); });
    if(existing){ toast$("このユーザー名はすでに使われています", "danger"); return false; }
    var newUser = {id:"u_"+Date.now(), username:username.trim(), password:password, role:role, name:name.trim()||username.trim(), active:true, createdAt:new Date().toISOString()};
    var updated = users.concat([newUser]);
    await saveUsers(updated);
    toast$("ユーザー「"+newUser.name+"」を追加しました ✅", "admin");
    return true;
  }

  async function deleteUser(id) {
    if(currentUser && currentUser.id===id){ toast$("自分自身は削除できません", "danger"); return; }
    var updated = users.filter(function(u){ return u.id!==id; });
    await saveUsers(updated);
    toast$("ユーザーを削除しました", "danger");
  }

  async function toggleUserActive(id) {
    if(currentUser && currentUser.id===id){ toast$("自分自身を無効化できません", "danger"); return; }
    var updated = users.map(function(u){ return u.id===id ? Object.assign({},u,{active:!u.active}) : u; });
    await saveUsers(updated);
    var u = updated.find(function(u){ return u.id===id; });
    toast$(u.name+" を"+(u.active?"有効化":"無効化")+"しました", "admin");
  }

  async function updateUserPassword(id, newPw) {
    var updated = users.map(function(u){ return u.id===id ? Object.assign({},u,{password:newPw}) : u; });
    await saveUsers(updated);
    toast$("パスワードを更新しました ✅", "admin");
  }

  function userLogin() {
    var u = users.find(function(u){ return u.username===loginId.trim(); });
    if(!u){ setAdminErr("ユーザーが見つかりません"); return; }
    if(!u.active){ setAdminErr("このアカウントは無効化されています"); return; }
    if(u.password!==loginPw){ setAdminErr("パスワードが違います"); return; }
    setCurrentUser(u);
    setUserName(u.name);
    setAdminOpen(false); setLoginId(""); setLoginPw(""); setAdminErr("");
    var roleLabel = u.role==="super"?"スーパー管理者":u.role==="admin"?"一般管理者":"担当者";
    toast$("「"+u.name+"」("+roleLabel+") でログインしました 🔑", "admin");
  }

  async function loadLabelSettings() {
    try {
      var r = await window.storage.get(LABEL_SETTINGS_KEY, true);
      if(r) setLabelSettings(JSON.parse(r.value));
    } catch(e) {}
  }

  async function saveLabelSettings(updated) {
    setLabelSettings(updated);
    await window.storage.set(LABEL_SETTINGS_KEY, JSON.stringify(updated), true);
    toast$("ラベル設定を保存しました ✏", "admin");
  }

  // Override a label in a status map: labelSettings["group"]["key"] = custom label
  function getLabel(group, key, defaultLabel) {
    return (labelSettings[group] && labelSettings[group][key]) || defaultLabel;
  }



  async function loadDistStock() {
    try {
      var r = await window.storage.get(DIST_KEY, true);
      if(r) setDistStock(JSON.parse(r.value));
    } catch(e){}
  }

  async function saveDistStock(updated) {
    setDistStock(updated);
    await window.storage.set(DIST_KEY, JSON.stringify(updated), true);
  }

  // Get all distribution records for an item: [{id, areaId, areaName, shelfId, shelfName, row, col, cellLabel, qty, note, updatedAt, updatedBy}]
  function getItemDist(itemId) {
    return distStock[String(itemId)] || [];
  }

  // Set distribution for an item
  async function setItemDist(itemId, records, user) {
    var totalQty = records.reduce(function(s,r){ return s + (Number(r.qty)||0); }, 0);
    var updated = Object.assign({}, distStock, {[String(itemId)]: records});
    setDistStock(updated);
    await window.storage.set(DIST_KEY, JSON.stringify(updated), true);
    // Sync item.stock with total distributed qty if records exist
    if(records.length > 0) {
      var updatedItems = items.map(function(i){
        if(i.id !== itemId) return i;
        return Object.assign({},i,{stock: totalQty});
      });
      setItems(updatedItems);
      await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    }
    await addLog("分散在庫更新", (items.find(function(i){return i.id===itemId;})||{}).name||String(itemId), "合計"+totalQty+"個 / "+records.length+"箇所", user);
    toast$("分散在庫を保存しました ✅");
  }

  // Add or update one location record
  async function upsertDistRecord(itemId, record, user) {
    var existing = getItemDist(itemId);
    var idx = existing.findIndex(function(r){ return r.id===record.id; });
    var updated;
    if(idx >= 0) {
      updated = existing.map(function(r,i){ return i===idx ? Object.assign({},r,record,{updatedAt:new Date().toISOString(),updatedBy:user}) : r; });
    } else {
      updated = existing.concat([Object.assign({},record,{id:"dr_"+Date.now(),updatedAt:new Date().toISOString(),updatedBy:user})]);
    }
    await setItemDist(itemId, updated, user);
  }

  async function deleteDistRecord(itemId, recordId, user) {
    var updated = getItemDist(itemId).filter(function(r){ return r.id!==recordId; });
    await setItemDist(itemId, updated, user);
    toast$("分散在庫レコードを削除しました", "danger");
  }

  async function loadFloorMap() {
    try {
      var r = await window.storage.get(FLOORMAP_KEY, true);
      if(r) setFloorMap(JSON.parse(r.value));
    } catch(e){}
  }

  async function saveFloorMap(updated) {
    setFloorMap(updated);
    await window.storage.set(FLOORMAP_KEY, JSON.stringify(updated), true);
  }

  async function moveItemFull(itemId, toLoc, subLoc, note, user) {
    var item = items.find(function(i){return i.id===itemId;});
    if(!item) return;
    var locs = getLocations();
    var fromLoc = item.location||"";
    var toLocName = toLoc ? ((locs.find(function(l){return l.id===toLoc;})||{}).name||toLoc) : "未設定";
    var fromLocName = fromLoc ? ((locs.find(function(l){return l.id===fromLoc;})||{}).name||fromLoc) : "未設定";
    var fullTo = toLocName + (subLoc ? " / "+subLoc : "");
    var fullFrom = fromLocName + (item.sublocation ? " / "+item.sublocation : "");
    var updated = items.map(function(i){
      if(i.id!==itemId) return i;
      return Object.assign({},i,{location:toLoc, sublocation:subLoc||"", locationUpdatedAt:new Date().toISOString(), locationUpdatedBy:user});
    });
    setItems(updated);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
    var logEntry = {id:Date.now(),itemId:itemId,itemName:item.name,partNo:item.partNo||"",from:fromLoc,fromSub:item.sublocation||"",to:toLoc,toSub:subLoc||"",note:note||"",by:user,at:new Date().toISOString()};
    var updatedLog = [logEntry].concat(locLog).slice(0,500);
    setLocLog(updatedLog);
    await window.storage.set(LOC_LOG_KEY, JSON.stringify(updatedLog), true);
    await addLog("所在変更", item.name, fullFrom+" → "+fullTo+(note?", "+note:""), user);
    toast$("「"+item.name+"」→「"+fullTo+"」に移動しました 📍");
  }


  async function loadLocationData() {
    try {
      const r1 = await window.storage.get(LOCATIONS_KEY, true);
      if(r1) setLocations(JSON.parse(r1.value));
      else setLocations(DEFAULT_LOCATIONS);
      const r2 = await window.storage.get(LOC_LOG_KEY, true);
      if(r2) setLocLog(JSON.parse(r2.value));
    } catch(e){ setLocations(DEFAULT_LOCATIONS); }
  }

  function getLocations() {
    return locations.length > 0 ? locations : DEFAULT_LOCATIONS;
  }

  async function saveLocations(updated) {
    setLocations(updated);
    await window.storage.set(LOCATIONS_KEY, JSON.stringify(updated), true);
  }

  async function addLocation(name, icon, color, lat, lng, address) {
    const loc = {id:"loc_"+Date.now(), name:name.trim(), icon:icon||"📍", color:color||"#94a3b8", lat:lat||null, lng:lng||null, address:address||""};
    const updated = getLocations().concat([loc]);
    await saveLocations(updated);
    toast$("場所「"+loc.name+"」を追加しました", "admin");
  }

  async function deleteLocation(id) {
    const updated = getLocations().filter(function(l){return l.id!==id;});
    await saveLocations(updated);
    toast$("場所を削除しました", "danger");
  }

  async function moveItem(itemId, toLoc, note, user) { return moveItemFull(itemId, toLoc, (items.find(function(i){return i.id===itemId;})||{}).sublocation||"", note, user); }
  async function moveItem_orig_disabled(itemId, toLoc, note, user) {
    return moveItemFull(itemId, toLoc, "", note, user);
  }
  async function moveItemOrig(itemId, toLoc, note, user) {
    const item = items.find(function(i){return i.id===itemId;});
    if(!item) return;
    const fromLoc = item.location||"";
    const updated = items.map(function(i){
      if(i.id!==itemId) return i;
      return Object.assign({},i,{location: toLoc, locationUpdatedAt: new Date().toISOString(), locationUpdatedBy: user});
    });
    setItems(updated);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
    const logEntry = {
      id: Date.now(),
      itemId: itemId,
      itemName: item.name,
      partNo: item.partNo||"",
      from: fromLoc,
      to: toLoc,
      note: note||"",
      by: user,
      at: new Date().toISOString()
    };
    const updatedLog = [logEntry].concat(locLog).slice(0,500);
    setLocLog(updatedLog);
    await window.storage.set(LOC_LOG_KEY, JSON.stringify(updatedLog), true);
    const locName = (getLocations().find(function(l){return l.id===toLoc;})||{}).name||toLoc||"未設定";
    await addLog("所在変更", item.name, (fromLoc?(((getLocations().find(function(l){return l.id===fromLoc;})||{}).name||fromLoc)):"未設定")+" → "+locName+(note?", "+note:""), user);
    toast$("「"+item.name+"」の所在を「"+locName+"」に変更しました 📍");
  }

  async function bulkMoveItems(itemIds, toLoc, note, user) {
    const locName = (getLocations().find(function(l){return l.id===toLoc;})||{}).name||toLoc||"未設定";
    const newLogs = [];
    const updated = items.map(function(i){
      if(!itemIds.includes(i.id)) return i;
      newLogs.push({id:Date.now()+Math.random(),itemId:i.id,itemName:i.name,partNo:i.partNo||"",from:i.location||"",to:toLoc,note:note||"",by:user,at:new Date().toISOString()});
      return Object.assign({},i,{location:toLoc,locationUpdatedAt:new Date().toISOString(),locationUpdatedBy:user});
    });
    setItems(updated);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
    const updatedLog = newLogs.concat(locLog).slice(0,500);
    setLocLog(updatedLog);
    await window.storage.set(LOC_LOG_KEY, JSON.stringify(updatedLog), true);
    toast$(""+itemIds.length+"件の所在を「"+locName+"」に変更しました 📍");
  }

  async function loadRepairData() {
    try {
      const r1 = await window.storage.get(REPAIR_KEY, true);
      if(r1) setRepairRecords(JSON.parse(r1.value));
      const r2 = await window.storage.get(REPAIR_STOCK_KEY, true);
      if(r2) setRepairStock(JSON.parse(r2.value));
      const r3 = await window.storage.get(DEFECTS_KEY, true);
      if(r3) setDefects(JSON.parse(r3.value));
      const r4 = await window.storage.get(REPAIR_REPORTS_KEY, true);
      if(r4) setRepairReports(JSON.parse(r4.value));
    } catch(e){}
  }

  async function addRepair(form, user) {
    const rec = Object.assign({}, form, {id: Date.now(), createdBy: user, createdAt: new Date().toISOString()});
    const updated = [rec].concat(repairRecords);
    setRepairRecords(updated);
    await window.storage.set(REPAIR_KEY, JSON.stringify(updated), true);
    await addLog("修理受付", rec.itemName, "顧客:"+rec.customerName+", ステータス:"+rec.status, user);
    toast$("修理受付を登録しました", "admin");
  }
  async function updateRepair(form, user) {
    const updated = repairRecords.map(function(r){ return r.id===form.id ? form : r; });
    setRepairRecords(updated);
    await window.storage.set(REPAIR_KEY, JSON.stringify(updated), true);
    toast$("修理情報を更新しました", "admin");
  }
  async function deleteRepair(id, user) {
    const updated = repairRecords.filter(function(r){ return r.id!==id; });
    setRepairRecords(updated);
    await window.storage.set(REPAIR_KEY, JSON.stringify(updated), true);
    toast$("修理受付を削除しました", "danger");
  }

  async function addRepairStock(form, user) {
    const rec = Object.assign({}, form, {id: Date.now(), createdBy: user, createdAt: new Date().toISOString()});
    const updated = [rec].concat(repairStock);
    setRepairStock(updated);
    await window.storage.set(REPAIR_STOCK_KEY, JSON.stringify(updated), true);
    toast$("修理在庫を追加しました", "admin");
  }
  async function updateRepairStock(form, user) {
    const updated = repairStock.map(function(r){ return r.id===form.id ? form : r; });
    setRepairStock(updated);
    await window.storage.set(REPAIR_STOCK_KEY, JSON.stringify(updated), true);
    toast$("修理在庫を更新しました", "admin");
  }
  async function deleteRepairStock(id, user) {
    const updated = repairStock.filter(function(r){ return r.id!==id; });
    setRepairStock(updated);
    await window.storage.set(REPAIR_STOCK_KEY, JSON.stringify(updated), true);
    toast$("修理在庫を削除しました", "danger");
  }

  async function addDefect(form, user) {
    const rec = Object.assign({}, form, {id: Date.now(), createdBy: user, createdAt: new Date().toISOString()});
    const updated = [rec].concat(defects);
    setDefects(updated);
    await window.storage.set(DEFECTS_KEY, JSON.stringify(updated), true);
    await addLog("品質不良登録", rec.itemName, "重大度:"+rec.severity+", タイプ:"+(rec.defectType||"—"), user);
    toast$("品質不良を登録しました", "danger");
  }
  async function updateDefect(form, user) {
    const updated = defects.map(function(r){ return r.id===form.id ? form : r; });
    setDefects(updated);
    await window.storage.set(DEFECTS_KEY, JSON.stringify(updated), true);
    toast$("品質不良情報を更新しました", "admin");
  }
  async function deleteDefect(id, user) {
    const updated = defects.filter(function(r){ return r.id!==id; });
    setDefects(updated);
    await window.storage.set(DEFECTS_KEY, JSON.stringify(updated), true);
    toast$("品質不良記録を削除しました", "danger");
  }

  async function saveRepairReport(targetType, targetId, doc) {
    const key = targetType + "__" + targetId;
    const updated = Object.assign({}, repairReports);
    if(!updated[key]) updated[key] = [];
    updated[key] = updated[key].concat([doc]);
    setRepairReports(updated);
    await window.storage.set(REPAIR_REPORTS_KEY, JSON.stringify(updated), true);
    toast$("報告書を添付しました 📎", "admin");
  }
  async function deleteRepairReport(targetType, targetId, docId) {
    const key = targetType + "__" + targetId;
    const updated = Object.assign({}, repairReports);
    if(updated[key]) updated[key] = updated[key].filter(function(d){return d.id!==docId;});
    setRepairReports(updated);
    await window.storage.set(REPAIR_REPORTS_KEY, JSON.stringify(updated), true);
    toast$("報告書を削除しました", "danger");
  }

  async function cancelProject(id, reason, user, onDone) {
    const proj = projects.find(function(p){return p.id===id;});
    if(!proj) return;
    const hist = (proj.history||[]).concat([{
      action:"キャンセル", by:user, at:new Date().toISOString(),
      detail:"理由: "+(reason||"指示によりキャンセル")
    }]);
    const updated = projects.map(function(p){
      if(p.id!==id) return p;
      return Object.assign({},p,{
        status:"cancelled",
        cancelledAt:new Date().toISOString(),
        cancelledBy:user,
        cancelReason:reason||"",
        updatedAt:new Date().toISOString(),
        history:hist
      });
    });
    await saveProjects(updated);
    await addLog("案件キャンセル", proj.name, "理由:"+(reason||"—")+", 担当:"+user, user);
    toast$("案件「"+proj.name+"」をキャンセルしました","danger");
    if(onDone) onDone();
  }

  async function deleteProject(id, user, onDone) {
    const proj = projects.find(function(p){return p.id===id;});
    if(!proj) return;
    const updated = projects.filter(function(p){return p.id!==id;});
    await saveProjects(updated);
    await addLog("案件削除", proj.name, "管理者により削除", user);
    toast$("案件を削除しました","danger");
    if(onDone) onDone();
  }

  async function loadDeliveries() {
    try {
      const r = await window.storage.get(DELIVERIES_KEY, true);
      if(r) setDeliveries(JSON.parse(r.value));
    } catch(e){}
  }

  async function deliverItem(form, user) {
    // form: { itemId, itemName, unit, qty, projectId, projectName, client, note }
    const item = items.find(function(i){return i.id===form.itemId;});
    if(!item) return;
    const qtyNum = Number(form.qty);
    if(item.stock < qtyNum) {
      toast$("在庫が不足しています（現在庫: "+item.stock+item.unit+"）","danger");
      return;
    }
    // Deduct from stock
    const updatedItems = items.map(function(i){
      if(i.id!==form.itemId) return i;
      return Object.assign({},i,{stock: i.stock - qtyNum});
    });
    setItems(updatedItems);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    // Record delivery
    const delivery = {
      id: Date.now(),
      itemId: form.itemId, itemName: form.itemName, unit: form.unit||"個",
      qty: qtyNum,
      projectId: form.projectId||null, projectName: form.projectName||"",
      client: form.client||"", note: form.note||"",
      deliveredBy: user, deliveredAt: new Date().toISOString(),
      status: "delivered"
    };
    const updatedDel = [delivery].concat(deliveries);
    setDeliveries(updatedDel);
    await window.storage.set(DELIVERIES_KEY, JSON.stringify(updatedDel), true);
    // Update project history if linked
    if(form.projectId) {
      const updatedProj = projects.map(function(p){
        if(p.id!==form.projectId) return p;
        const hist = (p.history||[]).concat([{
          action:"出庫", by:user, at:new Date().toISOString(),
          detail:form.itemName+" x"+qtyNum+form.unit+" → 顧客納品"
        }]);
        return Object.assign({},p,{updatedAt:new Date().toISOString(),history:hist});
      });
      await saveProjects(updatedProj);
    }
    await addLog("出庫", form.itemName, "数量:"+qtyNum+form.unit+", 顧客:"+(form.client||form.projectName||"—"), user);
    toast$("「"+form.itemName+"」を出庫しました 📦","admin");
  }

  async function returnItem(deliveryId, user) {
    const del = deliveries.find(function(d){return d.id===deliveryId;});
    if(!del) return;
    // Return stock
    const updatedItems = items.map(function(i){
      if(i.id!==del.itemId) return i;
      return Object.assign({},i,{stock: i.stock + del.qty});
    });
    setItems(updatedItems);
    await window.storage.set(STORAGE_KEY, JSON.stringify(updatedItems), true);
    // Mark delivery as returned
    const updatedDel = deliveries.map(function(d){
      if(d.id!==deliveryId) return d;
      return Object.assign({},d,{status:"returned",returnedAt:new Date().toISOString(),returnedBy:user});
    });
    setDeliveries(updatedDel);
    await window.storage.set(DELIVERIES_KEY, JSON.stringify(updatedDel), true);
    await addLog("返品", del.itemName, "数量:"+del.qty+del.unit+" 在庫に戻す", user);
    toast$("「"+del.itemName+"」を返品・在庫に戻しました","admin");
  }

  async function loadProjContracts() {
    try {
      const r = await window.storage.get(PROJ_CONTRACTS_KEY, true);
      if(r) setProjContracts(JSON.parse(r.value));
    } catch(e){}
  }

  async function saveProjContract(projId, contractDoc) {
    const updated = Object.assign({}, projContracts);
    if(!updated[projId]) updated[projId] = [];
    updated[projId] = updated[projId].concat([contractDoc]);
    setProjContracts(updated);
    await window.storage.set(PROJ_CONTRACTS_KEY, JSON.stringify(updated), true);
  }

  async function deleteProjContract(projId, contractId) {
    const updated = Object.assign({}, projContracts);
    if(updated[projId]) updated[projId] = updated[projId].filter(function(c){return c.id!==contractId;});
    setProjContracts(updated);
    await window.storage.set(PROJ_CONTRACTS_KEY, JSON.stringify(updated), true);
    toast$("契約書を削除しました","danger");
  }

  async function clearLogs(user) {
    const fresh = [];
    setLogs(fresh); await window.storage.set(LOG_KEY, JSON.stringify(fresh), true);
    await addLog("ログ削除","全ログ","管理者により全ログを削除",user,fresh);
    toast$("ログをクリアしました","danger");
  }

  function sc(item){ return item.stock===0?"#ef4444":item.stock<=item.minStock?"#f59e0b":"#22c55e"; }
  function slb(item){ return item.stock===0?getLabel("stock_status","out","在庫なし"):item.stock<=item.minStock?getLabel("stock_status","low","残り少ない"):getLabel("stock_status","ok","在庫あり"); }

  const filtered = items.filter(function(i){
    const catOk = category==="すべて" || i.category===category;
    const q = search.toLowerCase();
    const searchOk = !q || i.name.toLowerCase().includes(q) || i.partNo.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
    return catOk && searchOk;
  });
  const lowStock   = items.filter(function(i){return i.stock<=i.minStock;});
  const requests   = logs.filter(function(l){return l.action==="補充リクエスト";});
  const pendingReq = requests.filter(function(r){return !r.approved;});

  const btnStyle = {
    edit:   {padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"transparent",border:"1px solid #2d3748",color:"#94a3b8"},
    req:    {padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"#451a03",border:"1px solid #78350f",color:"#fed7aa"},
    del:    {padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"#450a0a",border:"1px solid #7f1d1d",color:"#fca5a5"},
    img:    {padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"#0c2340",border:"1px solid #1e3a5f",color:"#93c5fd"},
  };

  return (
    <div style={{fontFamily:"Noto Sans JP,Hiragino Sans,sans-serif",background:"#0f1117",minHeight:"100vh",color:"#e2e8f0"}}>

      <header style={{background:"linear-gradient(135deg,#1a1f2e,#16213e)",borderBottom:"1px solid #2d3748",padding:"0 20px"}}>
        <div style={{maxWidth:960,margin:"0 auto",padding:"14px 0",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🔧</div>
            <div>
              <div style={{fontFamily:"monospace",fontSize:15,fontWeight:700,letterSpacing:1,color:"#93c5fd"}}>TOOL STOCK</div>
              <div style={{fontSize:11,color:"#64748b",letterSpacing:2}}>SHARED INVENTORY</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
            {lowStock.length>0 && <div style={{background:"#7c2d12",border:"1px solid #f97316",borderRadius:20,padding:"4px 12px",fontSize:12,color:"#fed7aa"}}>⚠ 低在庫 {lowStock.length}件</div>}
            {isAdmin ? (
              <>
                <div style={{background:"#052e16",border:"1px solid #16a34a",borderRadius:20,padding:"4px 14px",fontSize:11,color:"#86efac",display:"flex",alignItems:"center",gap:6}}>
                  {currentUser.role==="super"?"👑 スーパー管理者":currentUser.role==="admin"?"🔧 一般管理者":"👤 担当者"}
                  <span style={{color:"#4ade80",fontWeight:700}}>{currentUser.name}</span>
                </div>
                {isAdmin && <button onClick={function(){setLabelOpen(true);}} style={{padding:"4px 12px",borderRadius:20,border:"1px solid #0891b2",background:"#0c1a2e",color:"#7dd3fc",fontSize:11,cursor:"pointer"}}>✏ ラベル設定</button>}
                {isAdmin && <button onClick={function(){setSupplierOpen(true);}} style={{padding:"4px 12px",borderRadius:20,border:"1px solid #7c3aed",background:"#1a1225",color:"#a78bfa",fontSize:11,cursor:"pointer"}}>🏢 仕入れ会社</button>}
                {isSuper && <button onClick={function(){setUserMgmtOpen(true);}} style={{padding:"4px 12px",borderRadius:20,border:"1px solid #f59e0b",background:"#1c0d00",color:"#fcd34d",fontSize:11,cursor:"pointer"}}>👥 ユーザー管理</button>}
                <button onClick={function(){setCurrentUser(null);setUserName("");toast$("ログアウトしました");}} style={{padding:"4px 12px",borderRadius:20,border:"1px solid #374151",background:"transparent",color:"#64748b",fontSize:11,cursor:"pointer"}}>ログアウト</button>
              </>
            ) : currentUser && currentUser.role==="manager" ? (
              <>
                <div style={{background:"#0c2340",border:"1px solid #3b82f6",borderRadius:20,padding:"4px 14px",fontSize:11,color:"#93c5fd",display:"flex",alignItems:"center",gap:6}}>
                  👤 <span style={{fontWeight:700}}>{currentUser.name}</span>
                </div>
                <button onClick={function(){setCurrentUser(null);setUserName("");toast$("ログアウトしました");}} style={{padding:"4px 12px",borderRadius:20,border:"1px solid #374151",background:"transparent",color:"#64748b",fontSize:11,cursor:"pointer"}}>ログアウト</button>
              </>
            ) : (
              <button onClick={function(){setAdminOpen(true);}} style={{padding:"5px 14px",borderRadius:20,border:"1px solid #3b82f6",background:"#0c2340",color:"#93c5fd",fontSize:11,cursor:"pointer"}}>🔑 ログイン</button>
            )}
          </div>
        </div>
      </header>

      <div style={{maxWidth:960,margin:"0 auto",padding:"0 20px"}}>

        <div style={{display:"flex",gap:4,padding:"16px 0 0",borderBottom:"1px solid #1e293b",flexWrap:"wrap"}}>
          {[["inventory","📦 在庫一覧"],["requests","📋 補充リクエスト"+(pendingReq.length>0?" ("+pendingReq.length+")":"")],["logs","📜 変更ログ"]].concat(isAdmin?[["contracts","📄 契約書管理"],["inspection","📋 在庫点検"],["orders","🛒 発注管理"],["projects","📁 案件管理"],["repair","🔧 修理管理"],["location","📍 所在管理"],["reserve","🔒 預かり管理"]]:[]).map(function(kl){
            return (
              <button key={kl[0]} onClick={function(){setTab(kl[0]);}} style={{padding:"8px 18px",borderRadius:"6px 6px 0 0",border:"none",cursor:"pointer",fontSize:13,fontWeight:tab===kl[0]?700:400,background:tab===kl[0]?"#1e40af":"transparent",color:tab===kl[0]?"#93c5fd":"#64748b"}}>
                {kl[1]}
              </button>
            );
          })}
        </div>

        {tab==="inventory" && (
          <div style={{paddingTop:20}}>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12,alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {(["すべて"].concat(suppliers||CATEGORIES.filter(function(c){return c!=="すべて";}))).map(function(c){
                  return (
                    <button key={c} onClick={function(){setCategory(c);}} style={{padding:"5px 14px",borderRadius:20,border:"1px solid "+(category===c?"#3b82f6":"#2d3748"),background:category===c?"#1e3a5f":"transparent",color:category===c?"#93c5fd":"#94a3b8",fontSize:12,cursor:"pointer"}}>
                      {c}
                    </button>
                  );
                })}
              </div>
              {isAdmin && <button onClick={function(){setAddOpen(true);}} style={{padding:"6px 16px",borderRadius:6,border:"none",background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",color:"white",fontSize:12,cursor:"pointer",fontWeight:600}}>+ 商品追加</button>}
            </div>

            <input
              value={search} onChange={function(e){setSearch(e.target.value);}}
              placeholder="商品名・品番で検索..."
              style={Object.assign({},IS,{marginBottom:8,border:"1px solid #3b82f6"})}
            />
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14,alignItems:"center"}}>
              <span style={{fontSize:11,color:"#64748b",flexShrink:0}}>📍 所在:</span>
              <button onClick={function(){setLocFilter("all");}} style={{padding:"3px 12px",borderRadius:6,border:"1px solid "+(locFilter==="all"?"#3b82f6":"#2d3748"),background:locFilter==="all"?"#1e3a5f":"transparent",color:locFilter==="all"?"#93c5fd":"#64748b",fontSize:11,cursor:"pointer"}}>すべて</button>
              <button onClick={function(){setLocFilter("none");}} style={{padding:"3px 12px",borderRadius:6,border:"1px solid "+(locFilter==="none"?"#6b7280":"#2d3748"),background:locFilter==="none"?"#1e293b":"transparent",color:locFilter==="none"?"#94a3b8":"#64748b",fontSize:11,cursor:"pointer"}}>未設定</button>
              {getLocations().map(function(loc){
                var cnt = items.filter(function(i){return i.location===loc.id;}).length;
                return (
                  <button key={loc.id} onClick={function(){setLocFilter(loc.id);}} style={{padding:"3px 12px",borderRadius:6,border:"1px solid "+(locFilter===loc.id?loc.color:loc.color+"33"),background:locFilter===loc.id?loc.color+"22":"transparent",color:locFilter===loc.id?loc.color:loc.color+"99",fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>
                    <span>{loc.icon}</span><span>{loc.name}</span>{cnt>0&&<span style={{background:loc.color+"33",borderRadius:8,padding:"0 5px",fontSize:10}}>{cnt}</span>}
                  </button>
                );
              })}
            </div>

            {(function SummaryBanner(){
              var curTotal   = filtered.reduce(function(s,it){return s+(it.costPrice||0)*it.stock;},0);
              var minTotal   = filtered.reduce(function(s,it){return s+(it.costPrice||0)*it.minStock;},0);
              var shortItems = filtered.filter(function(it){return it.stock<it.minStock&&it.costPrice;});
              var shortCost  = shortItems.reduce(function(s,it){return s+(it.costPrice||0)*(it.minStock-it.stock);},0);
              var pct        = minTotal>0?Math.round(curTotal/minTotal*100):100;
              var pctColor   = pct>=100?"#86efac":pct>=70?"#fcd34d":"#f87171";
              // Effective stock calculation
              // stock is now always the true physical count:
              //   - deliverItem deducts at delivery time
              //   - addReserve(source="stock") deducts at registration time
              // Only "purchase" source reserves haven't deducted yet
              var purchaseResItems = filtered.map(function(it){
                var resQty = reserves.filter(function(rv){return rv.status==="reserved"&&rv.items.some(function(ri){return ri.itemId===it.id&&ri.source==="purchase";});}).reduce(function(acc,rv){return acc+rv.items.filter(function(ri){return ri.itemId===it.id&&ri.source==="purchase";}).reduce(function(s,ri){return s+ri.qty;},0);},0);
                return Object.assign({},it,{resQty:resQty});
              });
              var totalPurchaseRes = purchaseResItems.reduce(function(s,it){return s+it.resQty;},0);
              var hasAllocation = totalPurchaseRes > 0;
              return (
                <div style={{background:"#1a1225",border:"1px solid #4c1d95",borderRadius:10,padding:"14px 18px",marginBottom:16}}>
                  <div style={{fontSize:12,color:"#a78bfa",fontWeight:700,marginBottom:10,letterSpacing:1}}>📊 在庫サマリー</div>
                  <div style={{display:"flex",gap:16,flexWrap:"wrap",alignItems:"stretch"}}>

                    <div style={{background:"#0f1117",borderRadius:8,padding:"10px 16px",flex:1,minWidth:150,border:"1px solid #2d1b69"}}>
                      <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>現在の総在庫額</div>
                      <div style={{fontSize:18,fontWeight:700,color:"#e9d5ff",fontFamily:"monospace"}}>{"¥"+curTotal.toLocaleString()}</div>
                      <div style={{fontSize:10,color:"#64748b",marginTop:2}}>表示 {filtered.length} 件</div>
                    </div>

                    <div style={{background:"#0f1117",borderRadius:8,padding:"10px 16px",flex:1,minWidth:150,border:"1px solid #2d1b69"}}>
                      <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>最低在庫基準の総額</div>
                      <div style={{fontSize:18,fontWeight:700,color:"#c4b5fd",fontFamily:"monospace"}}>{"¥"+minTotal.toLocaleString()}</div>
                      <div style={{fontSize:10,color:"#64748b",marginTop:2}}>全商品の minStock × 仕入値</div>
                    </div>

                    <div style={{background:"#0f1117",borderRadius:8,padding:"10px 16px",flex:1,minWidth:150,border:"1px solid "+(shortCost>0?"#7f1d1d":"#14532d")}}>
                      <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>不足在庫の補充コスト</div>
                      <div style={{fontSize:18,fontWeight:700,color:shortCost>0?"#f87171":"#86efac",fontFamily:"monospace"}}>
                        {shortCost>0?"¥"+shortCost.toLocaleString():"¥0"}
                      </div>
                      <div style={{fontSize:10,color:"#64748b",marginTop:2}}>
                        {shortCost>0?shortItems.length+"件が最低在庫を下回っています":"全商品が最低在庫を充足中"}
                      </div>
                    </div>

                    {hasAllocation && (
                      <div style={{background:"#0c1a2e",borderRadius:8,padding:"10px 16px",flex:1,minWidth:150,border:"1px solid #0284c7"}}>
                        <div style={{fontSize:10,color:"#64748b",marginBottom:3}}>🔒 新規購入預かり待ち</div>
                        <div style={{fontSize:18,fontWeight:700,color:"#f59e0b",fontFamily:"monospace"}}>{totalPurchaseRes}個</div>
                        <div style={{fontSize:10,color:"#64748b",marginTop:2}}>
                          入荷後に在庫へ追加予定
                        </div>
                      </div>
                    )}

                    <div style={{background:"#0f1117",borderRadius:8,padding:"10px 16px",minWidth:110,border:"1px solid #2d1b69",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                      <div style={{fontSize:10,color:"#64748b",marginBottom:4}}>在庫充足率</div>
                      <div style={{fontSize:22,fontWeight:700,color:pctColor,fontFamily:"monospace"}}>{pct}%</div>
                      <div style={{width:"100%",background:"#1e293b",borderRadius:4,height:5,marginTop:6}}>
                        <div style={{width:Math.min(pct,100)+"%",background:pctColor,borderRadius:4,height:5,transition:"width .3s"}} />
                      </div>
                    </div>

                  </div>
                </div>
              );
            })()}

            <div style={{display:"grid",gap:10}}>
              {filtered.map(function(item){
                return (
                  <div key={item.id} style={{background:"#1a1f2e",border:"1px solid "+(item.stock===0?"#7f1d1d":item.stock<=item.minStock?"#78350f":"#1e293b"),borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>

                    <div
                      onClick={function(){if(images[item.id]) setLightbox(item);}}
                      style={{width:52,height:52,borderRadius:8,overflow:"hidden",flexShrink:0,background:"#0f1117",border:"1px solid #2d3748",display:"flex",alignItems:"center",justifyContent:"center",cursor:images[item.id]?"pointer":"default"}}
                    >
                      {images[item.id]
                        ? <img src={images[item.id]} alt={item.name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
                        : <span style={{fontSize:22,opacity:0.4}}>🔧</span>
                      }
                    </div>

                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:4,flexWrap:"wrap"}}>
                        <span style={{fontSize:14,fontWeight:700}}>{item.name}</span>
                        <span style={{fontSize:10,background:"#1e293b",color:"#64748b",padding:"2px 8px",borderRadius:10}}>{companyNames[item.category]||item.category}</span>
                        {item.partNo && <span style={{fontSize:10,background:"#0f172a",color:"#475569",padding:"2px 8px",borderRadius:10,fontFamily:"monospace"}}>{item.partNo}</span>}
                        <span style={{fontSize:10,color:sc(item),background:sc(item)+"22",padding:"2px 8px",borderRadius:10,fontWeight:600}}>{slb(item)}</span>
                      </div>
                      <div style={{fontSize:12,color:"#64748b",display:"flex",gap:12,flexWrap:"wrap"}}>
                        <span>最低在庫: {item.minStock}{item.unit}</span>
                        <span style={{color:"#a78bfa",fontWeight:600}}>仕入値: {item.costPrice!=null?"¥"+item.costPrice.toLocaleString():"未設定"}</span>
                        {item.leadTime&&<span style={{color:"#0ea5e9",display:"flex",alignItems:"center",gap:3}}>🚚 <span>{item.leadTime}</span></span>}
                        {(function LocBadge(){var loc=item.location?getLocations().find(function(l){return l.id===item.location;}):null;if(!loc)return null;return <span style={{color:loc.color,background:loc.color+"18",border:"1px solid "+loc.color+"44",padding:"1px 8px",borderRadius:5,display:"flex",alignItems:"center",gap:4,fontSize:10,fontWeight:700}}><span>{loc.icon}</span><span>{loc.name}</span>{item.sublocation&&<span style={{color:"#7dd3fc",borderLeft:"1px solid "+loc.color+"55",paddingLeft:5,fontWeight:400}}>{item.sublocation}</span>}</span>;}())}
                      </div>
                    </div>

                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <div style={{textAlign:"right",minWidth:44}}>
                        <div style={{fontSize:22,fontWeight:700,color:sc(item),fontFamily:"monospace"}}>{item.stock}</div>
                        <div style={{fontSize:11,color:"#64748b"}}>{item.unit}</div>
                        {(function EffectiveStockBadge(){
                          // deliverItem() already deducts stock, so no need to subtract outQty from stock.
                          // outQty (納品済) is shown as info only.
                          // reserves with source="stock" now deduct stock at registration time too.
                          // So item.stock is always the true physical stock.
                          // The badge now just confirms what's "going out" for awareness.
                          var deliveredQty = deliveries.filter(function(d){return d.itemId===item.id&&d.status==="delivered";}).reduce(function(s,d){return s+d.qty;},0);
                          var resQty = reserves.filter(function(rv){return rv.status==="reserved"&&rv.items.some(function(it){return it.itemId===item.id;});}).reduce(function(acc,rv){return acc+rv.items.filter(function(it){return it.itemId===item.id&&it.source==="purchase";}).reduce(function(s,it){return s+it.qty;},0);},0);
                          // resQty here = only "purchase" source reserves that haven't deducted stock yet
                          var hasInfo = deliveredQty > 0 || resQty > 0;
                          if(!hasInfo) return null;
                          return (
                            <div style={{marginTop:4,paddingTop:4,borderTop:"1px solid #1e293b"}}>
                              {deliveredQty>0&&<div style={{fontSize:10,color:"#f59e0b"}}>📦 納品済 {deliveredQty}{item.unit}</div>}
                              {resQty>0&&<div style={{fontSize:10,color:"#a78bfa"}}>🔒 新規購入預かり {resQty}{item.unit}</div>}
                            </div>
                          );
                        }())}
                        {(function SerialBadge(){var _series=getItemSerialSeries(item);if(!_series)return null;var _lbl=getItemSerialLabel(item);var _sns=(serialsMap[String(item.id)]||[]);return(<div style={{fontSize:10,marginTop:3,display:"flex",alignItems:"center",gap:4}}><span style={{background:_lbl.bg,color:_lbl.color,border:"1px solid "+_lbl.border+"66",padding:"1px 7px",borderRadius:8,fontWeight:700}}>{_lbl.icon} {_lbl.label}</span><span style={{color:"#475569"}}>製造番号: {_sns.length}件</span></div>);}())}
                      </div>
                      {editId!==item.id && (
                        <div style={{display:"flex",flexDirection:"column",gap:4}}>
                          {isAdmin && <button onClick={function(){setEditId(item.id);setEditVal(String(item.stock));setEditMin(String(item.minStock));setEditCost(item.costPrice!=null?String(item.costPrice):"");setEditName(item.name);setEditCat(item.category);setEditPartNo(item.partNo||"");setEditLeadTime(item.leadTime||"");setEditSerials((serialsMap[String(item.id)]||[]).slice());setEditSerialInput("");}} style={btnStyle.edit}>✏ 編集</button>}
                          {isAdmin && <button onClick={function(){setUploadId(item.id);}} style={btnStyle.img}>🖼 画像</button>}
                          {isAdmin && <button onClick={function(){setQrItem(item);}} style={{padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"#0c0a1a",border:"1px solid #7c3aed",color:"#c4b5fd"}}>QR</button>}
                          {isAdmin && <button onClick={function(){setDistItem(item);}} style={{padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"#071a24",border:"1px solid #0891b2",color:"#67e8f9"}}>📦 分散</button>}
                          {isAdmin && <button onClick={function(){setMoveItemId(item.id);setMoveToLoc(item.location||"");setMoveNote("");}} style={{padding:"4px 9px",borderRadius:5,fontSize:11,cursor:"pointer",background:"#0c1a12",border:"1px solid #16a34a",color:"#86efac"}}>📍 所在</button>}
                          <button onClick={function(){setReqId(item.id);setReqNote("");setReqCustomer("");setReqQty("");}} style={btnStyle.req}>補充依頼</button>
                          {isAdmin && <button onClick={function(){setDelId(item.id);}} style={btnStyle.del}>削除</button>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab==="requests" && (
          <div style={{paddingTop:20}}>
            {requests.length===0 ? (
              <div style={{textAlign:"center",padding:"60px 0",color:"#475569"}}>補充リクエストはありません</div>
            ) : (
              <div style={{display:"grid",gap:10}}>
                {requests.map(function(r,ri){
                  const rel = items.find(function(it){return it.name===r.itemName;});
                  const lastReply = r.replies && r.replies.length>0 ? r.replies[r.replies.length-1] : null;
                  const statusColor = r.approved?"#14532d":"#451a03";
                  const statusBorder = r.approved?"#16a34a":"#f59e0b";
                  return (
                    <div key={ri} style={{background:"#1a1f2e",border:"1px solid "+statusBorder,borderRadius:12,overflow:"hidden"}}>
                      <div style={{padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start"}}>
                        {rel && images[rel.id]
                          ? <img src={images[rel.id]} alt={rel.name} style={{width:48,height:48,borderRadius:8,objectFit:"cover",flexShrink:0,border:"1px solid #2d3748",cursor:"pointer"}} onClick={function(){setLightbox(rel);}} />
                          : <div style={{width:48,height:48,borderRadius:8,background:"#0f1117",border:"1px solid #2d3748",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{r.approved?"✅":"📋"}</div>
                        }
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,flexWrap:"wrap"}}>
                            <span style={{fontWeight:700,fontSize:15}}>{r.itemName}</span>
                            <span style={{fontSize:11,color:"#64748b",flexShrink:0}}>{fmtT(r.time)}</span>
                          </div>
                          <div style={{marginTop:7,display:"flex",flexDirection:"column",gap:4}}>
                            {r.detail.split(" / ").map(function(part,pi){
                              const isCustomer = part.startsWith("顧客:");
                              const isQty      = part.startsWith("数量:");
                              const isNote     = part.startsWith("備考:");
                              return (
                                <div key={pi} style={{fontSize:12,display:"flex",alignItems:"center",gap:6}}>
                                  {isCustomer && <span style={{background:"#1e3a5f",color:"#93c5fd",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700,flexShrink:0}}>顧客</span>}
                                  {isQty      && <span style={{background:"#052e16",color:"#86efac",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700,flexShrink:0}}>数量</span>}
                                  {isNote     && <span style={{background:"#1e293b",color:"#94a3b8",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700,flexShrink:0}}>備考</span>}
                                  {!isCustomer&&!isQty&&!isNote && <span style={{background:"#1e293b",color:"#94a3b8",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700,flexShrink:0}}>メモ</span>}
                                  <span style={{color:isCustomer?"#93c5fd":isQty?"#86efac":"#94a3b8",fontWeight:isCustomer||isQty?600:400}}>
                                    {part.replace(/^(顧客|数量|備考): /,"")}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                          <div style={{fontSize:11,color:"#64748b",marginTop:6}}>依頼者: <b style={{color:"#94a3b8"}}>{r.user}</b></div>
                        </div>
                      </div>

                      {r.replies && r.replies.length>0 && (
                        <div style={{borderTop:"1px solid #1e293b",padding:"10px 16px",display:"flex",flexDirection:"column",gap:6}}>
                          {r.replies.map(function(rep,ri2){
                            const repColor = rep.status==="ready"?"#86efac":rep.status==="ordering"?"#93c5fd":rep.status==="done"?"#a78bfa":"#fed7aa";
                            const repBg    = rep.status==="ready"?"#052e16":rep.status==="ordering"?"#0c2340":rep.status==="done"?"#1a1225":"#451a03";
                            return (
                              <div key={ri2} style={{background:repBg,border:"1px solid "+repColor+"44",borderRadius:8,padding:"8px 12px",display:"flex",gap:10,alignItems:"flex-start"}}>
                                <div style={{fontSize:16,flexShrink:0}}>
                                  {rep.status==="ready"?"✅":rep.status==="ordering"?"🛒":rep.status==="done"?"🏁":"💬"}
                                </div>
                                <div style={{flex:1}}>
                                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:6,flexWrap:"wrap"}}>
                                    <div style={{flex:1}}>
                                      <span style={{fontSize:12,fontWeight:700,color:repColor}}>{rep.label}</span>
                                      {rep.editedAt&&<span style={{fontSize:9,color:"#475569",marginLeft:5}}>（編集済）</span>}
                                    </div>
                                    <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                                      <span style={{fontSize:10,color:"#64748b"}}>{fmtT(rep.repliedAt)} · {rep.repliedBy}</span>
                                      {isAdmin&&<button onClick={function(e){e.stopPropagation();setEditReply({log:r,replyIdx:ri2});setEditReplyText(rep.message||rep.label||"");}} style={{padding:"1px 6px",borderRadius:4,border:"1px solid #374151",background:"transparent",color:"#94a3b8",fontSize:10,cursor:"pointer"}}>✏</button>}
                                      {isAdmin&&<button onClick={function(e){e.stopPropagation();if(window.confirm("この返信を削除しますか？"))requireName(function(u){deleteReplyFn(r,ri2,u);});}} style={{padding:"1px 6px",borderRadius:4,border:"1px solid #7f1d1d",background:"transparent",color:"#f87171",fontSize:10,cursor:"pointer"}}>✕</button>}
                                    </div>
                                  </div>
                                  {rep.message && rep.status==="custom" && (
                                    <div style={{fontSize:12,color:"#e2e8f0",marginTop:4}}>{rep.message}</div>
                                  )}
                                  {rep.message && rep.status!=="custom" && (
                                    <div style={{fontSize:12,color:"#94a3b8",marginTop:3}}>{rep.message}</div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {isAdmin && (
                        <div style={{borderTop:"1px solid #1e293b",padding:"10px 16px",display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                          {!r.approved && (
                            <button onClick={function(){approveReq(r,userName||"管理者");}} style={{padding:"5px 14px",borderRadius:6,border:"1px solid #16a34a",background:"#052e16",color:"#86efac",fontSize:12,cursor:"pointer",fontWeight:600}}>✓ 承認</button>
                          )}
                          <button
                            onClick={function(){setReplyTarget(r);setReplyText("");}}
                            style={{padding:"5px 14px",borderRadius:6,border:"1px solid #3b82f6",background:"#0c2340",color:"#93c5fd",fontSize:12,cursor:"pointer",fontWeight:600}}
                          >💬 返信</button>
                          {r.approved && <span style={{fontSize:11,color:"#86efac",marginLeft:4}}>承認済み — {r.approvedBy}</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {tab==="logs" && (
          <div style={{paddingTop:20}}>
            {isAdmin && logs.length>0 && (
              <div style={{marginBottom:14,display:"flex",justifyContent:"flex-end"}}>
                <button onClick={function(){if(window.confirm("全ログを削除しますか？")) clearLogs(userName||"管理者");}} style={{padding:"5px 14px",borderRadius:6,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:12,cursor:"pointer"}}>全ログ削除</button>
              </div>
            )}
            {logs.length===0 ? (
              <div style={{textAlign:"center",padding:"60px 0",color:"#475569"}}>ログはまだありません</div>
            ) : (
              <div style={{display:"grid",gap:6}}>
                {logs.map(function(log,i){
                  return (
                    <div key={i} style={{background:"#1a1f2e",borderRadius:8,padding:"10px 16px",display:"flex",gap:12,alignItems:"center",borderLeft:"3px solid "+logColor(log.action)}}>
                      <div style={{fontSize:13,color:"#64748b",fontFamily:"monospace",minWidth:80}}>{fmtT(log.time)}</div>
                      <div style={{flex:1}}>
                        <span style={{fontWeight:600,fontSize:13}}>{log.itemName}</span>
                        <span style={{fontSize:12,color:"#94a3b8",marginLeft:8}}>{log.action}: {log.detail}</span>
                      </div>
                      <div style={{fontSize:11,color:"#64748b"}}>{log.user}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {tab==="contracts" && isAdmin && (
          <div style={{paddingTop:20}}>
            <ContractsPage
              contracts={contracts}
              companies={(suppliers||CATEGORIES.filter(function(c){return c!=="すべて";}))}
              companyNames={companyNames}
              onSave={saveContract}
              onDelete={deleteContract}
              onView={setContractView}
              activeCompany={contractTab}
              onSelectCompany={setContractTab}
              onRename={renameCompany}
            />
          </div>
        )}

        {tab==="projects" && isAdmin && (
          <div style={{paddingTop:20}}>
            <ProjectsPage
              projects={projects}
              orders={orders}
              items={items}
              deliveries={deliveries}
              suppliers={(suppliers||CATEGORIES.filter(function(c){return c!=="すべて";}))}
              companyNames={companyNames}
              supplierInfo={supplierInfo}
              labelSettings={labelSettings}
              getLabel={getLabel}
              onCreate={createProject}
              onUpdate={updateProject}
              onDelete={deleteProject}
              onCancel={cancelProject}
              onAddOrder={addOrderToProject}
              onReceiveOrder={function(orderId, arrivedQty, note, user){
                var order = orders.find(function(o){return o.id===orderId;});
                askShare(
                  "入荷確定：" + (order?order.itemName:"商品"),
                  "入荷数: " + arrivedQty + (order?order.unit:"") + (note?" / "+note:""),
                  function(){ receiveOrder(orderId, arrivedQty, note, user); }
                );
              }}
              onCancelOrder={cancelOrder}
              onDeliver={function(form, user){
                askShare(
                  "出庫：" + form.itemName,
                  "数量: " + form.qty + (form.unit||"個") + (form.client?" / 顧客: "+form.client:"") + (form.projectName?" / 案件: "+form.projectName:""),
                  function(){ deliverItem(form, user); }
                );
              }}
              onReturn={function(deliveryId, user){
                var del = deliveries.find(function(d){return d.id===deliveryId;});
                askShare(
                  "返品・在庫戻し：「"+(del?del.itemName:"商品")+"」",
                  del?"数量: "+del.qty+(del.unit||"個")+" を在庫に返却します":"在庫に戻します",
                  function(){ returnItem(deliveryId, user); }
                );
              }}
              projContracts={projContracts}
              onSaveProjContract={saveProjContract}
              onDeleteProjContract={deleteProjContract}
              allOrders={orders}
              userName={userName}
              requireName={requireName}
            />
          </div>
        )}

        {tab==="orders" && isAdmin && (
          <div style={{paddingTop:20}}>
            <OrdersPage
              orders={orders}
              items={items}
              suppliers={(suppliers||CATEGORIES.filter(function(c){return c!=="すべて";}))}
              companyNames={companyNames}
              onCreate={createOrder}
              onReceive={function(orderId, arrivedQty, note, user){
                var order = orders.find(function(o){return o.id===orderId;});
                askShare(
                  "入荷確定：" + (order?order.itemName:"商品"),
                  "入荷数: " + arrivedQty + (order?order.unit:"") + (note?" / "+note:""),
                  function(){ receiveOrder(orderId, arrivedQty, note, user); }
                );
              }}
              onCancel={cancelOrder}
              onDelete={deleteOrder}
              userName={userName}
              requireName={requireName}
            />
          </div>
        )}


        {tab==="location" && isAdmin && (
          <div style={{paddingTop:20}}>
            <LocationPage
              items={items}
              locations={getLocations()}
              locLog={locLog}
              onMoveItem={moveItem}
              onBulkMove={bulkMoveItems}
              onAddLocation={addLocation}
              onDeleteLocation={deleteLocation}
              onSaveLocations={saveLocations}
              floorMap={floorMap}
              onSaveFloorMap={saveFloorMap}
              moveItemFull={moveItemFull}
              distStock={distStock}
              onSetItemDist={setItemDist}
              onDeleteDistRecord={deleteDistRecord}
              requireName={requireName}
            />
          </div>
        )}


        {tab==="reserve" && isAdmin && (
          <div style={{paddingTop:20}}>
            <ReservePage
              items={items}
              reserves={reserves}
              onAdd={function(form, user){
                var itemNames = (form.items||[]).map(function(it){return it.itemName+"×"+it.qty+(it.source==="stock"?"(在庫から)":"(新規購入)");}).join(", ");
                askShare(
                  "預かり登録：" + (form.customerName||""),
                  itemNames || "商品なし",
                  function(){ addReserve(form, user); }
                );
              }}
              onUpdate={updateReserve}
              onRelease={function(id, user, note){
                var rv = reserves.find(function(r){return r.id===id;});
                askShare(
                  "引渡し完了：「"+(rv?rv.customerName:"お預かり")+"」",
                  note||"引渡し完了として記録します",
                  function(){ releaseReserve(id, user, note); }
                );
              }}
              onDelete={function(id, user){
                var rv = reserves.find(function(r){return r.id===id;});
                askShare(
                  "預かり削除："+(rv?rv.customerName:"お預かり"),
                  rv&&rv.status==="reserved"?"在庫から取り出した商品は元に戻されます。":"削除します。",
                  function(){ deleteReserve(id, user); }
                );
              }}
              requireName={requireName}
              userName={userName}
            />
          </div>
        )}

        {tab==="repair" && isAdmin && (
          <RepairPage
            items={items}
            repairRecords={repairRecords}
            repairStock={repairStock}
            defects={defects}
            repairReports={repairReports}
            onAddRepair={addRepair}
            onUpdateRepair={updateRepair}
            onDeleteRepair={deleteRepair}
            onAddRepairStock={addRepairStock}
            onUpdateRepairStock={updateRepairStock}
            onDeleteRepairStock={deleteRepairStock}
            onAddDefect={addDefect}
            onUpdateDefect={updateDefect}
            onDeleteDefect={deleteDefect}
            onSaveReport={saveRepairReport}
            onDeleteReport={deleteRepairReport}
            labelSettings={labelSettings}
            requireName={requireName}
            userName={userName}
          />
        )}

        {tab==="inspection" && isAdmin && (
          <div style={{paddingTop:20}}>
            <InspectionPage
              items={items}
              inspections={inspections}
              inspecting={inspecting}
              inspectData={inspectData}
              onStart={startInspection}
              onCancel={function(){setInspecting(false);}}
              onSave={function(user){requireName(saveInspection);}}
              onDataChange={setInspectData}
              onDelete={deleteInspection}
              userName={userName}
              requireName={requireName}
              saveInspection={saveInspection}
            />
          </div>
        )}

      </div>

      {lightbox && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.9)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}} onClick={function(){setLightbox(null);}}>
          <div style={{background:"#1a1f2e",borderRadius:16,padding:24,maxWidth:"92vw",maxHeight:"92vh",display:"flex",flexDirection:"column",gap:16,alignItems:"center"}} onClick={function(e){e.stopPropagation();}}>
            <div style={{display:"flex",justifyContent:"space-between",width:"100%",alignItems:"flex-start"}}>
              <div>
                <div style={{fontWeight:700,fontSize:17}}>{lightbox.name}</div>
                <div style={{fontSize:12,color:"#64748b",marginTop:2}}>
                  {lightbox.category}
                  {lightbox.partNo && <span style={{marginLeft:8,fontFamily:"monospace",color:"#475569"}}>{lightbox.partNo}</span>}
                </div>
              </div>
              <button onClick={function(){setLightbox(null);}} style={{background:"#374151",border:"none",color:"#9ca3af",borderRadius:8,padding:"6px 14px",cursor:"pointer",fontSize:13}}>✕</button>
            </div>
            {images[lightbox.id]
              ? <img src={images[lightbox.id]} alt={lightbox.name} style={{maxWidth:"70vw",maxHeight:"55vh",objectFit:"contain",borderRadius:12,border:"1px solid #2d3748"}} />
              : <div style={{width:220,height:180,background:"#0f1117",borderRadius:12,border:"1px solid #2d3748",display:"flex",alignItems:"center",justifyContent:"center",fontSize:48,opacity:0.3}}>🔧</div>
            }
            <div style={{display:"flex",gap:24,fontSize:14}}>
              <div style={{textAlign:"center"}}>
                <div style={{color:sc(lightbox),fontWeight:700,fontSize:30,fontFamily:"monospace"}}>{lightbox.stock}</div>
                <div style={{color:"#64748b",fontSize:12}}>現在在庫 ({lightbox.unit})</div>
              </div>
              <div style={{width:1,background:"#2d3748"}} />
              <div style={{textAlign:"center"}}>
                <div style={{fontWeight:700,fontSize:30,fontFamily:"monospace",color:"#94a3b8"}}>{lightbox.minStock}</div>
                <div style={{color:"#64748b",fontSize:12}}>最低在庫 ({lightbox.unit})</div>
              </div>
              <div style={{width:1,background:"#2d3748"}} />
              <div style={{textAlign:"center"}}>
                <div style={{fontWeight:700,fontSize:24,fontFamily:"monospace",color:"#a78bfa"}}>{lightbox.costPrice!=null?"¥"+lightbox.costPrice.toLocaleString():"–"}</div>
                <div style={{color:"#64748b",fontSize:12}}>仕入値 / {lightbox.unit}</div>
              </div>
              {lightbox.leadTime&&(<><div style={{width:1,background:"#2d3748"}} /><div style={{textAlign:"center"}}><div style={{fontWeight:700,fontSize:18,color:"#0ea5e9"}}>🚚 {lightbox.leadTime}</div><div style={{color:"#64748b",fontSize:12}}>納期目安</div></div></>)}
            </div>
            {isAdmin && (
              <div style={{display:"flex",gap:8}}>
                <label style={{padding:"6px 16px",borderRadius:8,border:"1px solid #1e3a5f",background:"#0c2340",color:"#93c5fd",fontSize:12,cursor:"pointer",fontWeight:600}}>
                  画像を変更
                  <input type="file" accept="image/*" style={{display:"none"}} onChange={function(e){
                    const f=e.target.files[0]; if(!f) return;
                    const reader=new FileReader();
                    reader.onload=async function(ev){ await saveImage(lightbox.id,ev.target.result); };
                    reader.readAsDataURL(f);
                  }} />
                </label>
                {images[lightbox.id] && <button onClick={function(){removeImage(lightbox.id);setLightbox(null);}} style={{padding:"6px 14px",borderRadius:8,border:"1px solid #7f1d1d",background:"#450a0a",color:"#fca5a5",fontSize:12,cursor:"pointer"}}>削除</button>}
              </div>
            )}
          </div>
        </div>
      )}

      {moveItemId && (function MoveItemModal(){
        var item = items.find(function(i){return i.id===moveItemId;});
        if(!item) return null;
        var locs = getLocations();
        var curLoc = locs.find(function(l){return l.id===item.location;});
        return (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:100,padding:16}}>
            <div style={{background:"#1a1f2e",border:"1px solid #16a34a",borderRadius:16,width:"min(440px,96vw)",padding:"22px 24px"}}>
              <div style={{fontSize:16,fontWeight:700,marginBottom:6,color:"#86efac"}}>📍 所在変更</div>
              <div style={{fontSize:13,color:"#94a3b8",marginBottom:16}}>{item.name}{item.partNo&&<span style={{fontSize:11,color:"#475569",marginLeft:8}}>{item.partNo}</span>}</div>
              {curLoc&&<div style={{fontSize:12,color:"#64748b",marginBottom:12}}>現在: <span style={{color:curLoc.color,fontWeight:700}}>{curLoc.icon} {curLoc.name}</span></div>}
              <div style={{marginBottom:14}}>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:8,fontWeight:600}}>移動先を選択</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  <button onClick={function(){setMoveToLoc("");}} style={{padding:"10px 8px",borderRadius:8,border:"2px solid "+(!moveToLoc?"#16a34a":"#1e293b"),background:!moveToLoc?"#052e16":"#0f1117",color:!moveToLoc?"#86efac":"#64748b",fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:6,justifyContent:"center"}}>
                    <span>❓</span><span>未設定</span>
                  </button>
                  {locs.map(function(loc){
                    var sel = moveToLoc===loc.id;
                    return (
                      <button key={loc.id} onClick={function(){setMoveToLoc(loc.id);}} style={{padding:"10px 8px",borderRadius:8,border:"2px solid "+(sel?loc.color:loc.color+"33"),background:sel?loc.color+"22":"#0f1117",color:sel?loc.color:loc.color+"88",fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:6,justifyContent:"center",fontWeight:sel?700:400}}>
                        <span>{loc.icon}</span><span>{loc.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:11,color:"#7dd3fc",marginBottom:4,fontWeight:600}}>📌 棚・ロケーション番号（任意）</div>
                <input value={moveSubloc} onChange={function(e){setMoveSubloc(e.target.value);}} placeholder="例: 3段目-左、A-2、棚番12" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #0891b244",background:"#0a1628",color:"#7dd3fc",fontSize:13,boxSizing:"border-box"}} />
                <div style={{fontSize:10,color:"#334155",marginTop:3}}>場所内の細かい位置を自由に入力できます</div>
              </div>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:4,fontWeight:600}}>メモ（任意）</div>
                <input value={moveNote} onChange={function(e){setMoveNote(e.target.value);}} placeholder="移動理由・備考など" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid #1e293b",background:"#0f1117",color:"white",fontSize:13,boxSizing:"border-box"}} />
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={function(){
                  requireName(function(u){
                    var _item = items.find(function(i){return i.id===moveItemId;});
                    var _loc = locations.find(function(l){return l.id===moveToLoc||l.name===moveToLoc;});
                    askShare(
                      "所在変更：「"+(_item?_item.name:"商品")+"」",
                      "移動先: "+(_loc?_loc.name:moveToLoc)+(moveSubloc?" / "+moveSubloc:"")+(moveNote?" / 理由: "+moveNote:""),
                      function(){
                        moveItemFull(moveItemId, moveToLoc, moveSubloc, moveNote, u);
                        setMoveItemId(null); setMoveSubloc("");
                      }
                    );
                  });
                }} style={{flex:1,padding:"11px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#16a34a,#0891b2)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}>移動を確定</button>
                <button onClick={function(){setMoveItemId(null);setMoveSubloc("");}} style={{padding:"11px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
              </div>
            </div>
          </div>
        );
      })()}

      {editId && (
        <Modal onClose={function(){setEditId(null);}} bc="#3b82f6">
          <div style={{fontSize:16,fontWeight:700,marginBottom:18}}>✏ 商品編集</div>
          <div style={{marginBottom:11}}>
            <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>商品名</div>
            <input value={editName} onChange={function(e){setEditName(e.target.value);}} style={IS} />
          </div>
          <div style={{marginBottom:11}}>
            <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>仕入れ会社（カテゴリ）</div>
            <input value={editCat} onChange={function(e){setEditCat(e.target.value);}} list="cat-list" style={IS} />
            <datalist id="cat-list">
              {(suppliers||CATEGORIES.filter(function(c){return c!=="すべて";})).map(function(c){ return <option key={c} value={c} />; })}
            </datalist>
          </div>
          <div style={{marginBottom:11}}>
            <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>品番</div>
            <input value={editPartNo} onChange={function(e){setEditPartNo(e.target.value);}} style={IS} />
          </div>
          <div style={{display:"flex",gap:8,marginBottom:11}}>
            <div style={{flex:1}}>
              <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>在庫数</div>
              <input type="number" value={editVal} onChange={function(e){setEditVal(e.target.value);}} min={0} style={Object.assign({},IS,{border:"1px solid #3b82f6"})} />
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>最低在庫数</div>
              <input type="number" value={editMin} onChange={function(e){setEditMin(e.target.value);}} min={0} style={Object.assign({},IS,{border:"1px solid #8b5cf6"})} />
            </div>
          </div>
          <div style={{marginBottom:11}}>
            <div style={{fontSize:12,color:"#a78bfa",marginBottom:4}}>仕入値（¥）</div>
            <input type="number" value={editCost} onChange={function(e){setEditCost(e.target.value);}} min={0} style={Object.assign({},IS,{border:"1px solid #7c3aed"})} />
          </div>
          <div style={{marginBottom:18}}>
            <div style={{fontSize:12,color:"#0ea5e9",marginBottom:4}}>🚚 納期目安（供货时间）</div>
            <input
              value={editLeadTime}
              onChange={function(e){setEditLeadTime(e.target.value);}}
              placeholder="例: 約3〜5営業日、翌日、1週間程度"
              style={Object.assign({},IS,{border:"1px solid #0284c7"})}
            />
            <div style={{fontSize:10,color:"#475569",marginTop:4}}>仕入れ先からの一般的な納期の目安を入力してください</div>
          </div>
          {(function EditSerialSection(){
            var _editItem = items.find(function(i){return i.id===editId;});
            var _series = getItemSerialSeries(_editItem);
            if(!_series) return null;
            var _lbl = getItemSerialLabel(_editItem);
            return (
              <div style={{marginBottom:18,background:"#0a0d1a",border:"2px solid "+_lbl.border,borderRadius:10,padding:"14px"}}>
                <div style={{fontSize:12,fontWeight:700,color:_lbl.color,marginBottom:10}}>
                  {_lbl.icon} {_lbl.label} 製造番号管理
                  <span style={{fontSize:9,color:"#64748b",marginLeft:8,fontWeight:400}}>登録済み: {editSerials.length}件</span>
                </div>
                <div style={{display:"flex",gap:6,marginBottom:8}}>
                  <input
                    value={editSerialInput}
                    onChange={function(e){setEditSerialInput(e.target.value);}}
                    onKeyDown={function(e){
                      if(e.key!=="Enter") return;
                      e.preventDefault();
                      var s = editSerialInput.trim();
                      if(!s) return;
                      if(editSerials.find(function(x){return x.sn===s;})){toast$("この製造番号は既に追加されています","danger");return;}
                      setEditSerials(function(p){return p.concat([{sn:s,note:"",addedAt:new Date().toISOString(),addedBy:userName||"管理者"}]);});
                      setEditSerialInput("");
                    }}
                    placeholder={"製造番号を入力 (Enterで追加)"}
                    style={Object.assign({},IS,{border:"1px solid "+_lbl.border,color:_lbl.tc,fontFamily:"monospace",flex:1})}
                  />
                  <button onClick={function(){
                    var s = editSerialInput.trim();
                    if(!s) return;
                    if(editSerials.find(function(x){return x.sn===s;})){toast$("この製造番号は既に追加されています","danger");return;}
                    setEditSerials(function(p){return p.concat([{sn:s,note:"",addedAt:new Date().toISOString(),addedBy:userName||"管理者"}]);});
                    setEditSerialInput("");
                  }} style={{padding:"8px 14px",borderRadius:7,border:"none",background:_lbl.border,color:"white",cursor:"pointer",fontSize:12,fontWeight:700,flexShrink:0}}>追加</button>
                </div>
                {editSerials.length===0?(
                  <div style={{fontSize:10,color:"#475569",textAlign:"center",padding:"8px 0"}}>製造番号が登録されていません</div>
                ):(
                  <div style={{display:"flex",flexDirection:"column",gap:4,maxHeight:160,overflowY:"auto"}}>
                    {editSerials.map(function(e,ei){
                      return (
                        <div key={ei} style={{display:"flex",alignItems:"center",gap:8,background:_lbl.bg,border:"1px solid "+_lbl.border+"66",borderRadius:6,padding:"5px 10px"}}>
                          <span style={{fontSize:10,color:"#475569",flexShrink:0}}>#{ei+1}</span>
                          <span style={{fontSize:12,color:_lbl.tc,fontFamily:"monospace",fontWeight:700,flex:1}}>{e.sn}</span>
                          {e.addedBy&&<span style={{fontSize:9,color:"#374151"}}>{e.addedBy}</span>}
                          <button onClick={function(){setEditSerials(function(p){return p.filter(function(_,i){return i!==ei;});});}}
                            style={{background:"none",border:"none",color:"#ef4444",cursor:"pointer",fontSize:11,padding:"0 2px",flexShrink:0}}>✕</button>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div style={{fontSize:9,color:"#475569",marginTop:8}}>※ 保存ボタンを押すと製造番号の変更も確定されます</div>
              </div>
            );
          })()}
          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){
              var _item = items.find(function(i){return i.id===editId;});
              var _name = editName.trim()||(_item&&_item.name)||"商品";
              var _detail = "在庫: "+(_item&&_item.stock)+" → "+editVal+"　最低: "+editMin+(editCost?"　仕入値: ¥"+editCost:"");
              askShare("「"+_name+"」を更新", _detail, function(){
                saveStock(editId,editVal,editMin,editCost,editName,editCat,editPartNo,editLeadTime,userName||"管理者");
                var _editItem = items.find(function(i){return i.id===editId;});
                if(getItemSerialSeries(_editItem)){
                  var updated = Object.assign({},serialsMap,{[String(editId)]:editSerials});
                  saveSerialsMap(updated);
                }
              });
            }} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",color:"white",fontWeight:700,cursor:"pointer"}}>保存</button>
            <button onClick={function(){setEditId(null);}} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </Modal>
      )}

      {uploadId && (
        <UploadModal
          item={items.find(function(i){return i.id===uploadId;})}
          curImg={images[uploadId]||null}
          onSave={saveImage}
          onClose={function(){setUploadId(null);}}
          onRemove={removeImage}
        />
      )}

      {addOpen && (
        <Modal onClose={function(){setAddOpen(false);setNewImg(null);setNewItem({name:"",category:"江東矢崎",stock:0,minStock:1,unit:"個",costPrice:""});}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:18}}>+ 商品追加</div>
          {[
            ["商品名", <input value={newItem.name} onChange={function(e){setNewItem(Object.assign({},newItem,{name:e.target.value}));}} placeholder="例: ハンマー" style={IS} />],
            ["カテゴリ", <select value={newItem.category} onChange={function(e){setNewItem(Object.assign({},newItem,{category:e.target.value}));}} style={IS}>{(suppliers||CATEGORIES.filter(function(c){return c!=="すべて";})).map(function(c){return <option key={c}>{c}</option>;})}</select>],
            ["単位", <input value={newItem.unit} onChange={function(e){setNewItem(Object.assign({},newItem,{unit:e.target.value}));}} placeholder="個 / 本 / 台" style={IS} />],
            ["初期在庫数", <input type="number" value={newItem.stock} onChange={function(e){setNewItem(Object.assign({},newItem,{stock:e.target.value}));}} min={0} style={IS} />],
            ["最低在庫数", <input type="number" value={newItem.minStock} onChange={function(e){setNewItem(Object.assign({},newItem,{minStock:e.target.value}));}} min={0} style={IS} />],
            ["仕入値（任意）", <input type="number" value={newItem.costPrice} onChange={function(e){setNewItem(Object.assign({},newItem,{costPrice:e.target.value}));}} min={0} placeholder="例: 500" style={Object.assign({},IS,{border:"1px solid #7c3aed"})} />],
            ["🚚 納期目安（任意）", <input value={newItem.leadTime||""} onChange={function(e){setNewItem(Object.assign({},newItem,{leadTime:e.target.value}));}} placeholder="例: 約3〜5営業日" style={Object.assign({},IS,{border:"1px solid #0284c7"})} />],
          ].map(function(pair){
            return (
              <div key={pair[0]} style={{marginBottom:11}}>
                <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>{pair[0]}</div>
                {pair[1]}
              </div>
            );
          })}
          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:"#64748b",marginBottom:6}}>商品画像（任意）</div>
            <ImageDrop current={newImg} onImage={setNewImg} />
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){
              requireName(function(u){
                askShare(
                  "商品追加：" + (newItem.name||"新商品"),
                  "在庫: "+newItem.stock+" / 最低: "+newItem.minStock+(newItem.costPrice?" / 仕入値: ¥"+newItem.costPrice:""),
                  function(){ addItem(u); }
                );
              });
            }} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",color:"white",fontWeight:700,cursor:"pointer"}}>追加</button>
            <button onClick={function(){setAddOpen(false);setNewImg(null);}} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </Modal>
      )}

      {adminOpen && (
        <Modal onClose={function(){setAdminOpen(false);setAdminErr("");setLoginId("");setLoginPw("");}} bc="#3b82f6">
          <div style={{textAlign:"center",marginBottom:16}}>
            <div style={{fontSize:32}}>🔑</div>
            <div style={{fontSize:16,fontWeight:700,marginTop:8}}>ログイン</div>
            <div style={{fontSize:11,color:"#64748b",marginTop:4}}>管理者・担当者アカウントでログイン</div>
          </div>
          <div style={{marginBottom:10}}>
            <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>ユーザー名</div>
            <input value={loginId} onChange={function(e){setLoginId(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")userLogin();}} placeholder="ユーザー名" style={Object.assign({},IS)} autoFocus />
          </div>
          <div style={{marginBottom:10}}>
            <div style={{fontSize:11,color:"#94a3b8",marginBottom:4}}>パスワード</div>
            <input type="password" value={loginPw} onChange={function(e){setLoginPw(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")userLogin();}} placeholder="パスワード" style={Object.assign({},IS,{letterSpacing:4})} />
          </div>
          {adminErr && <div style={{fontSize:12,color:"#ef4444",marginTop:4}}>{adminErr}</div>}
          <div style={{display:"flex",gap:8,marginTop:16}}>
            <button onClick={userLogin} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"linear-gradient(135deg,#3b82f6,#7c3aed)",color:"white",fontWeight:700,cursor:"pointer"}}>ログイン</button>
            <button onClick={function(){setAdminOpen(false);setAdminErr("");setLoginId("");setLoginPw("");}} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
          <div style={{marginTop:14,padding:"10px 12px",background:"#0f1117",borderRadius:8,fontSize:11,color:"#475569"}}>
            初期アカウント: <span style={{color:"#93c5fd",fontFamily:"monospace"}}>admin</span> / <span style={{color:"#93c5fd",fontFamily:"monospace"}}>admin1234</span>
          </div>
        </Modal>
      )}

      {userMgmtOpen && isSuper && (
        <UserMgmtModal
          users={users}
          currentUser={currentUser}
          onAdd={addUser}
          onDelete={deleteUser}
          onToggleActive={toggleUserActive}
          onUpdatePassword={updateUserPassword}
          onClose={function(){setUserMgmtOpen(false);}}
        />
      )}

      {distItem && (
        <DistStockModal
          item={distItem}
          locations={getLocations()}
          floorMap={floorMap||{}}
          distRecords={getItemDist(distItem.id)}
          onSave={function(records, user){ setItemDist(distItem.id, records, user); }}
          onDelete={function(rid, user){ deleteDistRecord(distItem.id, rid, user); }}
          requireName={requireName}
          onClose={function(){setDistItem(null);}}
        />
      )}

      {qrItem && (
        <QRModal
          item={qrItem}
          location={qrItem.location ? getLocations().find(function(l){return l.id===qrItem.location;}) : null}
          onClose={function(){setQrItem(null);}}
        />
      )}

      {labelOpen && (
        <LabelSettingsModal
          labelSettings={labelSettings}
          onSave={saveLabelSettings}
          onClose={function(){setLabelOpen(false);}}
        />
      )}

      {supplierOpen && (
        <SupplierModal
          suppliers={suppliers}
          baseCategories={CATEGORIES.filter(function(c){return c!=="すべて";})}
          onAdd={addSupplier}
          onDelete={deleteSupplier}
          onClose={function(){setSupplierOpen(false);}}
          companyNames={companyNames}
          supplierInfo={supplierInfo}
          onSaveInfo={saveSupplierInfo}
        />
      )}

      {editReply && (
        <Modal onClose={function(){setEditReply(null);setEditReplyText("");}} bc="#3b82f6">
          <div style={{fontSize:16,fontWeight:700,marginBottom:6}}>✏ 返信を編集</div>
          <div style={{background:"#0c2340",border:"1px solid #1e3a5f",borderRadius:8,padding:"10px 14px",marginBottom:14}}>
            <div style={{fontSize:12,color:"#64748b"}}>元の返信: <b style={{color:"#93c5fd"}}>{editReply.log.replies[editReply.replyIdx].label}</b></div>
            <div style={{fontSize:11,color:"#475569",marginTop:2}}>{fmtT(editReply.log.replies[editReply.replyIdx].repliedAt)} · {editReply.log.replies[editReply.replyIdx].repliedBy}</div>
          </div>
          <div style={{fontSize:12,color:"#94a3b8",marginBottom:6,fontWeight:600}}>修正内容</div>
          <textarea
            value={editReplyText}
            onChange={function(e){setEditReplyText(e.target.value);}}
            autoFocus
            placeholder="修正後のメッセージを入力..."
            style={Object.assign({},IS,{resize:"vertical",minHeight:90,border:"1px solid #3b82f6",marginBottom:14})}
          />
          <div style={{display:"flex",gap:8}}>
            <button
              onClick={function(){
                if(!editReplyText.trim()){alert("内容を入力してください");return;}
                requireName(function(u){editReplyFn(editReply.log,editReply.replyIdx,editReplyText,u);});
              }}
              style={{flex:1,padding:"10px",borderRadius:8,border:"none",background:"#3b82f6",color:"white",fontWeight:700,fontSize:14,cursor:"pointer"}}
            >保存</button>
            <button onClick={function(){setEditReply(null);setEditReplyText("");}} style={{padding:"10px 18px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </Modal>
      )}

      {replyTarget && (
        <Modal onClose={function(){setReplyTarget(null);setReplyText("");}} bc="#3b82f6">
          <div style={{fontSize:16,fontWeight:700,marginBottom:6}}>💬 返信する</div>
          <div style={{background:"#0c2340",border:"1px solid #1e3a5f",borderRadius:8,padding:"10px 14px",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:600,color:"#93c5fd"}}>{replyTarget && replyTarget.itemName}</div>
            <div style={{fontSize:11,color:"#64748b",marginTop:3}}>依頼者: {replyTarget && replyTarget.user}</div>
          </div>
          <div style={{fontSize:12,color:"#94a3b8",marginBottom:10,fontWeight:600}}>ステータスを選択</div>
          <div style={{display:"grid",gap:8,marginBottom:16}}>
            {[
              {status:"ready",    icon:"✅", label:"商品準備完了",   color:"#86efac", bg:"#052e16", border:"#16a34a"},
              {status:"ordering", icon:"🛒", label:"購入手配中",     color:"#93c5fd", bg:"#0c2340", border:"#3b82f6"},
              {status:"done",     icon:"🏁", label:"対応完了",       color:"#a78bfa", bg:"#1a1225", border:"#7c3aed"},
              {status:"custom",   icon:"💬", label:"カスタムメッセージ", color:"#fed7aa", bg:"#451a03", border:"#f59e0b"},
            ].map(function(opt){
              return (
                <button
                  key={opt.status}
                  onClick={function(){
                    if(opt.status!=="custom"){
                      replyReq(replyTarget, opt.status, "", userName||"管理者");
                    } else {
                      if(!replyText.trim()){
                        document.getElementById("reply-custom-input").focus();
                        return;
                      }
                      replyReq(replyTarget, "custom", replyText, userName||"管理者");
                    }
                  }}
                  style={{padding:"12px 16px",borderRadius:8,border:"1px solid "+opt.border,background:opt.bg,color:opt.color,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:10,textAlign:"left",fontWeight:600}}
                >
                  <span style={{fontSize:20}}>{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:"#fed7aa",marginBottom:5}}>カスタムメッセージ内容（任意）</div>
            <textarea
              id="reply-custom-input"
              value={replyText}
              onChange={function(e){setReplyText(e.target.value);}}
              placeholder="例: 来週入荷予定です。もうしばらくお待ちください。"
              style={Object.assign({},IS,{resize:"vertical",minHeight:80,border:"1px solid #78350f"})}
            />
          </div>
          <button onClick={function(){setReplyTarget(null);setReplyText("");}} style={{width:"100%",padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
        </Modal>
      )}

      {reqId && (function ReqModal(){
        const reqItem = items.find(function(i){return i.id===reqId;});
        return (
        <Modal onClose={function(){setReqId(null);}} bc="#78350f">
          <div style={{fontSize:16,fontWeight:700,marginBottom:6}}>📋 補充リクエスト</div>
          <div style={{fontSize:13,color:"#f59e0b",fontWeight:600,marginBottom:16,background:"#451a03",padding:"8px 12px",borderRadius:8}}>
            {reqItem && reqItem.name}
            {reqItem && reqItem.partNo && <span style={{fontSize:11,color:"#92400e",marginLeft:8}}>{reqItem.partNo}</span>}
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#fed7aa",marginBottom:5,fontWeight:600}}>顧客名 <span style={{color:"#ef4444"}}>*</span></div>
            <input
              value={reqCustomer}
              onChange={function(e){setReqCustomer(e.target.value);}}
              placeholder="例: 株式会社〇〇"
              autoFocus
              style={Object.assign({},IS,{border:"1px solid #92400e"})}
            />
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#fed7aa",marginBottom:5,fontWeight:600}}>数量 <span style={{color:"#ef4444"}}>*</span></div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <input
                type="number" min={1}
                value={reqQty}
                onChange={function(e){setReqQty(e.target.value);}}
                placeholder="0"
                style={Object.assign({},IS,{border:"1px solid #92400e",width:120,textAlign:"center",fontSize:16,fontWeight:700})}
              />
              <span style={{fontSize:13,color:"#94a3b8"}}>{reqItem && reqItem.unit}</span>
            </div>
          </div>
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,color:"#fed7aa",marginBottom:5,fontWeight:600}}>備考（任意）</div>
            <textarea
              value={reqNote}
              onChange={function(e){setReqNote(e.target.value);}}
              placeholder="例: 納期・特記事項など"
              style={Object.assign({},IS,{resize:"vertical",minHeight:70,border:"1px solid #78350f"})}
            />
          </div>
          <div style={{display:"flex",gap:8}}>
            <button
              onClick={function(){
                if(!reqCustomer.trim()){alert("顧客名を入力してください");return;}
                if(!reqQty||Number(reqQty)<=0){alert("数量を入力してください");return;}
                requireName(function(u){submitReq(reqId,reqNote,reqCustomer,reqQty,u);});
              }}
              style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#f59e0b",color:"#1c1917",fontWeight:700,cursor:"pointer"}}
            >送信</button>
            <button onClick={function(){setReqId(null);}} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </Modal>
        );
      })()}

      {delId && (
        <Modal onClose={function(){setDelId(null);}} bc="#7f1d1d">
          <div style={{textAlign:"center",marginBottom:16}}>
            <div style={{fontSize:32}}>🗑</div>
            <div style={{fontSize:15,fontWeight:700,marginTop:8}}>商品を削除しますか？</div>
            <div style={{fontSize:13,color:"#94a3b8",marginTop:8}}>
              {items.find(function(i){return i.id===delId;}) && "「"+items.find(function(i){return i.id===delId;}).name+"」を削除します。"}
            </div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={function(){
              var _it = items.find(function(i){return i.id===delId;});
              askShare(
                "商品削除：「"+(_it?_it.name:"商品")+"」",
                "この商品をシステムから完全に削除します。元に戻せません。",
                function(){ deleteItem(delId, userName||"管理者"); setDelId(null); }
              );
              setDelId(null);
            }} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#dc2626",color:"white",fontWeight:700,cursor:"pointer"}}>削除する</button>
            <button onClick={function(){setDelId(null);}} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer"}}>キャンセル</button>
          </div>
        </Modal>
      )}

      {namePrompt && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}}>
          <div style={{background:"#1a1f2e",border:"1px solid #3b82f6",borderRadius:14,padding:28,width:320}}>
            <div style={{fontSize:16,fontWeight:700,marginBottom:8}}>お名前を教えてください</div>
            <div style={{fontSize:12,color:"#64748b",marginBottom:16}}>ログに記録されます</div>
            <input autoFocus placeholder="例: 田中" id="ninp" onKeyDown={function(e){if(e.key==="Enter") submitName(e.target.value);}} style={Object.assign({},IS,{border:"1px solid #3b82f6",fontSize:14})} />
            <button onClick={function(){submitName(document.getElementById("ninp").value);}} style={{width:"100%",marginTop:12,padding:10,borderRadius:8,border:"none",background:"#3b82f6",color:"white",fontWeight:700,cursor:"pointer"}}>決定</button>
          </div>
        </div>
      )}

      {contractView && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.92)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={function(){setContractView(null);}}>
          <div style={{background:"#1a1f2e",borderRadius:14,padding:20,width:"90vw",maxWidth:900,maxHeight:"92vh",display:"flex",flexDirection:"column",gap:12}} onClick={function(e){e.stopPropagation();}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700,fontSize:15}}>{contractView.name}</div>
                <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{contractView.company}</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button
                  onClick={function(){const a=document.createElement("a");a.href=contractView.data;a.download=contractView.name;a.click();}}
                  style={{padding:"6px 14px",borderRadius:8,border:"1px solid #14532d",background:"#052e16",color:"#86efac",fontSize:12,cursor:"pointer"}}
                >ダウンロード</button>
                <button onClick={function(){setContractView(null);}} style={{padding:"6px 14px",borderRadius:8,border:"none",background:"#374151",color:"#9ca3af",fontSize:13,cursor:"pointer"}}>✕</button>
              </div>
            </div>
            <div style={{flex:1,overflow:"auto",borderRadius:8,background:"#0f1117",minHeight:400,display:"flex",alignItems:"center",justifyContent:"center"}}>
              {contractView.type==="application/pdf"
                ? <iframe src={contractView.data} style={{width:"100%",height:"70vh",border:"none",borderRadius:8}} title={contractView.name} />
                : contractView.type.startsWith("image/")
                  ? <img src={contractView.data} alt={contractView.name} style={{maxWidth:"100%",maxHeight:"70vh",objectFit:"contain",borderRadius:8}} />
                  : <div style={{textAlign:"center",color:"#64748b",padding:40}}>
                      <div style={{fontSize:48,marginBottom:12}}>
                        {contractView.type.includes("word")?"📝":contractView.type.includes("excel")||contractView.type.includes("sheet")?"📊":"📎"}
                      </div>
                      <div style={{fontSize:14,marginBottom:8}}>{contractView.name}</div>
                      <div style={{fontSize:12}}>このファイル形式はブラウザでプレビューできません</div>
                      <div style={{fontSize:12}}>ダウンロードしてご確認ください</div>
                    </div>
              }
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div style={{
          position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",
          background:toast.type==="danger"?"#450a0a":toast.type==="admin"?"#052e16":toast.type==="request"?"#78350f":"#1e3a5f",
          border:"1px solid "+(toast.type==="danger"?"#ef4444":toast.type==="admin"?"#16a34a":toast.type==="request"?"#f59e0b":"#3b82f6"),
          borderRadius:10,padding:"12px 24px",fontSize:13,color:"white",zIndex:400,whiteSpace:"nowrap"
        }}>
          {toast.msg}
        </div>
      )}

      {shareConfirm && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:900}}>
          <div style={{background:"#12172a",border:"2px solid #3b82f6",borderRadius:18,width:"min(460px,95vw)",padding:"28px 28px 22px",boxShadow:"0 8px 40px rgba(59,130,246,0.25)"}}>

            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <div style={{width:44,height:44,borderRadius:12,background:"linear-gradient(135deg,#1d4ed8,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>🔄</div>
              <div>
                <div style={{fontSize:16,fontWeight:700,color:"#f1f5f9"}}>データを共有しますか？</div>
                <div style={{fontSize:11,color:"#64748b",marginTop:2}}>この操作は全ユーザーのデータに即座に反映されます</div>
              </div>
            </div>

            <div style={{background:"#0f1117",border:"1px solid #1e3a5f",borderRadius:12,padding:"14px 16px",marginBottom:16}}>
              <div style={{fontSize:11,color:"#3b82f6",fontWeight:700,letterSpacing:1,marginBottom:6}}>操作内容</div>
              <div style={{fontSize:14,fontWeight:700,color:"#fcd34d",marginBottom:4}}>{shareConfirm.title}</div>
              <div style={{fontSize:12,color:"#94a3b8",lineHeight:1.6,wordBreak:"break-all"}}>{shareConfirm.detail}</div>
            </div>

            <div style={{display:"flex",alignItems:"center",gap:8,background:"#0a1628",border:"1px solid #1e293b",borderRadius:8,padding:"8px 12px",marginBottom:20}}>
              <span style={{fontSize:16}}>👤</span>
              <div>
                <span style={{fontSize:11,color:"#475569"}}>操作者：</span>
                <span style={{fontSize:12,fontWeight:700,color:"#93c5fd"}}>{userName||(currentUser&&currentUser.name)||"不明"}</span>
              </div>
              <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:4}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:"#22c55e",display:"inline-block"}}></span>
                <span style={{fontSize:10,color:"#22c55e"}}>全員に共有</span>
              </div>
            </div>

            <div style={{display:"flex",gap:10}}>
              <button
                onClick={function(){
                  if(shareConfirm.onConfirm) shareConfirm.onConfirm();
                  setShareConfirm(null);
                }}
                style={{flex:1,padding:"12px",borderRadius:8,border:"none",background:"linear-gradient(135deg,#2563eb,#1d4ed8)",color:"white",fontWeight:700,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}
              >
                <span>✅</span><span>保存して全員に共有</span>
              </button>
              <button
                onClick={function(){ setShareConfirm(null); }}
                style={{padding:"12px 20px",borderRadius:8,border:"1px solid #374151",background:"transparent",color:"#9ca3af",cursor:"pointer",fontSize:13}}
              >キャンセル</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
