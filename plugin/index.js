var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@eshaz/web-worker/cjs/browser.js
var require_browser = __commonJS({
  "node_modules/@eshaz/web-worker/cjs/browser.js"(exports, module) {
    module.exports = Worker;
  }
});

// node_modules/tiny-pinyin/dist/dict.js
var require_dict = __commonJS({
  "node_modules/tiny-pinyin/dist/dict.js"(exports, module) {
    "use strict";
    var UNIHANS = ["阿", "哎", "安", "肮", "凹", "八", "挀", "扳", "邦", "勹", "陂", "奔", "伻", "屄", "边", "灬", "憋", "汃", "冫", "癶", "峬", "嚓", "偲", "参", "仓", "撡", "冊", "嵾", "曽", "叉", "芆", "辿", "伥", "抄", "车", "抻", "阷", "吃", "充", "抽", "出", "欻", "揣", "巛", "刅", "吹", "旾", "逴", "呲", "匆", "凑", "粗", "汆", "崔", "邨", "搓", "咑", "呆", "丹", "当", "刀", "嘚", "扥", "灯", "氐", "甸", "刁", "爹", "丁", "丟", "东", "吺", "厾", "耑", "垖", "吨", "多", "妸", "诶", "奀", "鞥", "儿", "发", "帆", "匚", "飞", "分", "丰", "覅", "仏", "紑", "夫", "旮", "侅", "甘", "冈", "皋", "戈", "给", "根", "刯", "工", "勾", "估", "瓜", "乖", "关", "光", "归", "丨", "呙", "哈", "咍", "佄", "夯", "茠", "诃", "黒", "拫", "亨", "噷", "叿", "齁", "乎", "花", "怀", "欢", "巟", "灰", "昏", "吙", "丌", "加", "戋", "江", "艽", "阶", "巾", "坕", "冂", "丩", "凥", "姢", "噘", "军", "咔", "开", "刊", "忼", "尻", "匼", "肎", "劥", "空", "抠", "扝", "夸", "蒯", "宽", "匡", "亏", "坤", "扩", "垃", "来", "兰", "啷", "捞", "肋", "勒", "崚", "哩", "俩", "奁", "良", "撩", "毟", "拎", "伶", "溜", "囖", "龙", "瞜", "噜", "驴", "娈", "掠", "抡", "罗", "呣", "妈", "埋", "嫚", "牤", "猫", "么", "呅", "门", "甿", "咪", "宀", "喵", "乜", "民", "名", "谬", "摸", "哞", "毪", "嗯", "拏", "腉", "囡", "囔", "孬", "疒", "娞", "恁", "能", "妮", "拈", "娘", "鸟", "捏", "囜", "宁", "妞", "农", "羺", "奴", "女", "奻", "疟", "黁", "挪", "喔", "讴", "妑", "拍", "眅", "乓", "抛", "呸", "喷", "匉", "丕", "囨", "剽", "氕", "姘", "乒", "钋", "剖", "仆", "七", "掐", "千", "呛", "悄", "癿", "亲", "靑", "卭", "丘", "区", "峑", "缺", "夋", "呥", "穣", "娆", "惹", "人", "扔", "日", "茸", "厹", "邚", "挼", "堧", "婑", "瞤", "捼", "仨", "毢", "三", "桒", "掻", "閪", "森", "僧", "杀", "筛", "山", "伤", "弰", "奢", "申", "升", "尸", "収", "书", "刷", "衰", "闩", "双", "脽", "吮", "说", "厶", "忪", "捜", "苏", "狻", "夊", "孙", "唆", "他", "囼", "坍", "汤", "夲", "忑", "熥", "剔", "天", "旫", "帖", "厅", "囲", "偷", "凸", "湍", "推", "吞", "乇", "穵", "歪", "弯", "尣", "危", "昷", "翁", "挝", "乌", "夕", "虲", "仙", "乡", "灱", "些", "心", "星", "凶", "休", "吁", "吅", "削", "坃", "丫", "恹", "央", "幺", "倻", "一", "囙", "应", "哟", "佣", "优", "扜", "囦", "曰", "晕", "帀", "災", "兂", "匨", "傮", "则", "贼", "怎", "増", "扎", "捚", "沾", "张", "佋", "蜇", "贞", "争", "之", "中", "州", "朱", "抓", "拽", "专", "妆", "隹", "宒", "卓", "乲", "宗", "邹", "租", "钻", "厜", "尊", "昨", "兙"];
    var PINYINS = ["A", "AI", "AN", "ANG", "AO", "BA", "BAI", "BAN", "BANG", "BAO", "BEI", "BEN", "BENG", "BI", "BIAN", "BIAO", "BIE", "BIN", "BING", "BO", "BU", "CA", "CAI", "CAN", "CANG", "CAO", "CE", "CEN", "CENG", "CHA", "CHAI", "CHAN", "CHANG", "CHAO", "CHE", "CHEN", "CHENG", "CHI", "CHONG", "CHOU", "CHU", "CHUA", "CHUAI", "CHUAN", "CHUANG", "CHUI", "CHUN", "CHUO", "CI", "CONG", "COU", "CU", "CUAN", "CUI", "CUN", "CUO", "DA", "DAI", "DAN", "DANG", "DAO", "DE", "DEN", "DENG", "DI", "DIAN", "DIAO", "DIE", "DING", "DIU", "DONG", "DOU", "DU", "DUAN", "DUI", "DUN", "DUO", "E", "EI", "EN", "ENG", "ER", "FA", "FAN", "FANG", "FEI", "FEN", "FENG", "FIAO", "FO", "FOU", "FU", "GA", "GAI", "GAN", "GANG", "GAO", "GE", "GEI", "GEN", "GENG", "GONG", "GOU", "GU", "GUA", "GUAI", "GUAN", "GUANG", "GUI", "GUN", "GUO", "HA", "HAI", "HAN", "HANG", "HAO", "HE", "HEI", "HEN", "HENG", "HM", "HONG", "HOU", "HU", "HUA", "HUAI", "HUAN", "HUANG", "HUI", "HUN", "HUO", "JI", "JIA", "JIAN", "JIANG", "JIAO", "JIE", "JIN", "JING", "JIONG", "JIU", "JU", "JUAN", "JUE", "JUN", "KA", "KAI", "KAN", "KANG", "KAO", "KE", "KEN", "KENG", "KONG", "KOU", "KU", "KUA", "KUAI", "KUAN", "KUANG", "KUI", "KUN", "KUO", "LA", "LAI", "LAN", "LANG", "LAO", "LE", "LEI", "LENG", "LI", "LIA", "LIAN", "LIANG", "LIAO", "LIE", "LIN", "LING", "LIU", "LO", "LONG", "LOU", "LU", "LV", "LUAN", "LVE", "LUN", "LUO", "M", "MA", "MAI", "MAN", "MANG", "MAO", "ME", "MEI", "MEN", "MENG", "MI", "MIAN", "MIAO", "MIE", "MIN", "MING", "MIU", "MO", "MOU", "MU", "N", "NA", "NAI", "NAN", "NANG", "NAO", "NE", "NEI", "NEN", "NENG", "NI", "NIAN", "NIANG", "NIAO", "NIE", "NIN", "NING", "NIU", "NONG", "NOU", "NU", "NV", "NUAN", "NVE", "NUN", "NUO", "O", "OU", "PA", "PAI", "PAN", "PANG", "PAO", "PEI", "PEN", "PENG", "PI", "PIAN", "PIAO", "PIE", "PIN", "PING", "PO", "POU", "PU", "QI", "QIA", "QIAN", "QIANG", "QIAO", "QIE", "QIN", "QING", "QIONG", "QIU", "QU", "QUAN", "QUE", "QUN", "RAN", "RANG", "RAO", "RE", "REN", "RENG", "RI", "RONG", "ROU", "RU", "RUA", "RUAN", "RUI", "RUN", "RUO", "SA", "SAI", "SAN", "SANG", "SAO", "SE", "SEN", "SENG", "SHA", "SHAI", "SHAN", "SHANG", "SHAO", "SHE", "SHEN", "SHENG", "SHI", "SHOU", "SHU", "SHUA", "SHUAI", "SHUAN", "SHUANG", "SHUI", "SHUN", "SHUO", "SI", "SONG", "SOU", "SU", "SUAN", "SUI", "SUN", "SUO", "TA", "TAI", "TAN", "TANG", "TAO", "TE", "TENG", "TI", "TIAN", "TIAO", "TIE", "TING", "TONG", "TOU", "TU", "TUAN", "TUI", "TUN", "TUO", "WA", "WAI", "WAN", "WANG", "WEI", "WEN", "WENG", "WO", "WU", "XI", "XIA", "XIAN", "XIANG", "XIAO", "XIE", "XIN", "XING", "XIONG", "XIU", "XU", "XUAN", "XUE", "XUN", "YA", "YAN", "YANG", "YAO", "YE", "YI", "YIN", "YING", "YO", "YONG", "YOU", "YU", "YUAN", "YUE", "YUN", "ZA", "ZAI", "ZAN", "ZANG", "ZAO", "ZE", "ZEI", "ZEN", "ZENG", "ZHA", "ZHAI", "ZHAN", "ZHANG", "ZHAO", "ZHE", "ZHEN", "ZHENG", "ZHI", "ZHONG", "ZHOU", "ZHU", "ZHUA", "ZHUAI", "ZHUAN", "ZHUANG", "ZHUI", "ZHUN", "ZHUO", "ZI", "ZONG", "ZOU", "ZU", "ZUAN", "ZUI", "ZUN", "ZUO", ""];
    var EXCEPTIONS = {
      "曾": "ZENG",
      // CENG 曾
      "沈": "SHEN",
      // CHEN 沈
      "嗲": "DIA",
      // DIE 嗲
      "碡": "ZHOU",
      // DU 碡
      "聒": "GUO",
      // GUA 聒
      "炔": "QUE",
      // GUI 炔
      "蚵": "KE",
      // HE 蚵
      "砉": "HUA",
      // HUO 砉
      "嬤": "MO",
      // MA 嬤
      "嬷": "MO",
      // MA 嬷
      "蹒": "PAN",
      // MAN 蹒
      "蹊": "XI",
      // QI 蹊
      "丬": "PAN",
      // QIANG 丬
      "霰": "XIAN",
      // SAN 霰
      "莘": "XIN",
      // SHEN 莘
      "豉": "CHI",
      // SHI 豉
      "饧": "XING",
      // TANG 饧
      "筠": "JUN",
      // YUN 筠
      "长": "CHANG",
      // ZHANG 长
      "帧": "ZHEN",
      // ZHENG 帧
      "峙": "SHI",
      // ZHI 峙
      "郍": "NA",
      "芎": "XIONG",
      "谁": "SHUI"
    };
    module.exports = {
      PINYINS,
      UNIHANS,
      EXCEPTIONS
    };
  }
});

// node_modules/tiny-pinyin/dist/core.js
var require_core = __commonJS({
  "node_modules/tiny-pinyin/dist/core.js"(exports, module) {
    "use strict";
    var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
      return typeof obj;
    } : function(obj) {
      return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
    };
    var DICT = require_dict();
    var FIRST_PINYIN_UNIHAN = "阿";
    var LAST_PINYIN_UNIHAN = "鿿";
    var LATIN = 1;
    var PINYIN = 2;
    var UNKNOWN = 3;
    var supported = null;
    var COLLATOR = void 0;
    function patchDict(patchers) {
      if (!patchers) return;
      if (typeof patchers === "function") {
        patchers = [patchers];
      }
      if (patchers.forEach) {
        patchers.forEach(function(p) {
          typeof p === "function" && p(DICT);
        });
      }
    }
    function isSupported2(force) {
      if (!force && supported !== null) {
        return supported;
      }
      if ((typeof Intl === "undefined" ? "undefined" : _typeof(Intl)) === "object" && Intl.Collator) {
        COLLATOR = new Intl.Collator(["zh-Hans-CN", "zh-CN"]);
        supported = Intl.Collator.supportedLocalesOf(["zh-CN"]).length === 1;
      } else {
        supported = false;
      }
      return supported;
    }
    function genToken(ch) {
      var UNIHANS = DICT.UNIHANS;
      var PINYINS = DICT.PINYINS;
      var EXCEPTIONS = DICT.EXCEPTIONS;
      var token = {
        source: ch
        // First check EXCEPTIONS map, then search with UNIHANS table.
      };
      if (ch in EXCEPTIONS) {
        token.type = PINYIN;
        token.target = EXCEPTIONS[ch];
        return token;
      }
      var offset = -1;
      var cmp = void 0;
      if (ch.charCodeAt(0) < 256) {
        token.type = LATIN;
        token.target = ch;
        return token;
      } else {
        cmp = COLLATOR.compare(ch, FIRST_PINYIN_UNIHAN);
        if (cmp < 0) {
          token.type = UNKNOWN;
          token.target = ch;
          return token;
        } else if (cmp === 0) {
          token.type = PINYIN;
          offset = 0;
        } else {
          cmp = COLLATOR.compare(ch, LAST_PINYIN_UNIHAN);
          if (cmp > 0) {
            token.type = UNKNOWN;
            token.target = ch;
            return token;
          } else if (cmp === 0) {
            token.type = PINYIN;
            offset = UNIHANS.length - 1;
          }
        }
      }
      token.type = PINYIN;
      if (offset < 0) {
        var begin = 0;
        var end = UNIHANS.length - 1;
        while (begin <= end) {
          offset = ~~((begin + end) / 2);
          var unihan = UNIHANS[offset];
          cmp = COLLATOR.compare(ch, unihan);
          if (cmp === 0) {
            break;
          } else if (cmp > 0) {
            begin = offset + 1;
          } else {
            end = offset - 1;
          }
        }
      }
      if (cmp < 0) {
        offset--;
      }
      token.target = PINYINS[offset];
      if (!token.target) {
        token.type = UNKNOWN;
        token.target = token.source;
      }
      return token;
    }
    function parse2(str) {
      if (typeof str !== "string") {
        throw new Error("argument should be string.");
      }
      if (!isSupported2()) {
        throw new Error("not support Intl or zh-CN language.");
      }
      return str.split("").map(function(v) {
        return genToken(v);
      });
    }
    module.exports = {
      isSupported: isSupported2,
      parse: parse2,
      patchDict,
      genToken,
      // inner usage
      convertToPinyin: function convertToPinyin(str, separator, lowerCase) {
        return parse2(str).map(function(v) {
          if (lowerCase && v.type === PINYIN) {
            return v.target.toLowerCase();
          }
          return v.target;
        }).join(separator || "");
      }
    };
  }
});

// node_modules/tiny-pinyin/dist/patchers/56l.js
var require_l = __commonJS({
  "node_modules/tiny-pinyin/dist/patchers/56l.js"(exports, module) {
    "use strict";
    exports = module.exports = function patcher(DICT) {
      DICT.EXCEPTIONS = {
        "嗲": "DIA",
        // DIE 嗲
        "碡": "ZHOU",
        // DU 碡
        "聒": "GUO",
        // GUA 聒
        "炔": "QUE",
        // GUI 炔
        "蚵": "KE",
        // HE 蚵
        "砉": "HUA",
        // HUO 砉
        "嬷": "MO",
        // MA 嬷 新增
        "蹊": "XI",
        // QI 蹊
        "丬": "PAN",
        // QIANG 丬
        "霰": "XIAN",
        // SAN 霰
        "豉": "CHI",
        // SHI 豉
        "饧": "XING",
        // TANG 饧
        "帧": "ZHEN",
        // ZHENG 帧
        "芎": "XIONG",
        // 芎
        "谁": "SHUI",
        // 谁
        "钶": "KE"
        // 钶
        // Update UNIHANS dict.
      };
      DICT.UNIHANS[91] = "伕";
      DICT.UNIHANS[347] = "仚";
      DICT.UNIHANS[393] = "诌";
      DICT.UNIHANS[39] = "婤";
      DICT.UNIHANS[50] = "腠";
      DICT.UNIHANS[369] = "攸";
      DICT.UNIHANS[123] = "乯";
      DICT.UNIHANS[171] = "刕";
      DICT.UNIHANS[102] = "佝";
      DICT.UNIHANS[126] = "犿";
      DICT.UNIHANS[176] = "列";
      DICT.UNIHANS[178] = "刢";
      DICT.UNIHANS[252] = "娝";
      DICT.UNIHANS[330] = "偸";
    };
    exports.shouldPatch = function shouldPatch(toToken) {
      if (typeof toToken !== "function") return false;
      if (toToken("伕").target === "FOU" && toToken("仚").target === "XIA" && toToken("诌").target === "ZHONG" && toToken("婤").target === "CHONG" && toToken("腠").target === "CONG" && toToken("攸").target === "YONG" && toToken("乯").target === "HOU" && toToken("刕").target === "LENG" && toToken("佝").target === "GONG" && toToken("犿").target === "HUAI" && toToken("列").target === "LIAO" && toToken("刢").target === "LIN" && toToken("钶").target === "E") {
        return true;
      }
      return false;
    };
  }
});

// node_modules/tiny-pinyin/dist/index.js
var require_dist = __commonJS({
  "node_modules/tiny-pinyin/dist/index.js"(exports, module) {
    "use strict";
    var pinyin = require_core();
    var patcher56L = require_l();
    if (pinyin.isSupported() && patcher56L.shouldPatch(pinyin.genToken)) {
      pinyin.patchDict(patcher56L);
    }
    module.exports = pinyin;
  }
});

// src/dsp.js
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i += 1) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const ang = -2 * Math.PI / len;
    const wr = Math.cos(ang);
    const wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1;
      let ci = 0;
      for (let k = 0; k < half; k += 1) {
        const a = i + k;
        const b = a + half;
        const xr = re[b] * cr - im[b] * ci;
        const xi = re[b] * ci + im[b] * cr;
        const ur = re[a];
        const ui = im[a];
        re[a] = ur + xr;
        im[a] = ui + xi;
        re[b] = ur - xr;
        im[b] = ui - xi;
        const ncr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = ncr;
      }
    }
  }
}
function relDb(spec, index) {
  const v = spec.db[index] - (Number.isFinite(spec.refDb) ? spec.refDb : spec.peak);
  return v < spec.floorDb ? spec.floorDb : v;
}
function hann(n) {
  const w = new Float32Array(n);
  for (let i = 0; i < n; i += 1) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1));
  return w;
}
function createSpectrogramAccumulator({ columns, fftSize, sampleRate: sampleRate2, totalSamples: totalSamples3, floorDb = -110 }) {
  const cols = Math.max(8, columns);
  const n = fftSize;
  const bins = n >> 1;
  const db = new Float32Array(cols * bins);
  const win = hann(n);
  const usable = Math.max(0, totalSamples3);
  const hop = usable > n ? Math.max(1, Math.floor((usable - n) / Math.max(1, cols - 1))) : 1;
  const starts = new Float32Array(cols);
  for (let c = 0; c < cols; c += 1) {
    starts[c] = Math.min(Math.max(0, usable - n), c * hop);
  }
  let next = 0;
  let peak = -Infinity;
  let sumSquares = 0;
  let sampleCount = 0;
  const re = new Float32Array(n);
  const im = new Float32Array(n);
  let carry = new Float32Array(0);
  let carryStart = 0;
  const compute = (start, buf, bufStart) => {
    const local = start - bufStart;
    for (let i = 0; i < n; i += 1) {
      const idx = local + i;
      re[i] = idx >= 0 && idx < buf.length ? buf[idx] * win[i] : 0;
      im[i] = 0;
    }
    fft(re, im);
    const base = next * bins;
    for (let k = 0; k < bins; k += 1) {
      const v = 10 * Math.log10(re[k] * re[k] + im[k] * im[k] + 1e-30);
      db[base + k] = v;
      if (v > peak) peak = v;
    }
  };
  return {
    get processed() {
      return next;
    },
    /** buf 覆盖绝对采样区间 [bufStart, bufStart + buf.length) */
    push(buf, bufStart) {
      for (let i = 0; i < buf.length; i += 1) sumSquares += buf[i] * buf[i];
      sampleCount += buf.length;
      let data3 = buf;
      let base = bufStart;
      if (carry.length) {
        data3 = new Float32Array(carry.length + buf.length);
        data3.set(carry, 0);
        data3.set(buf, carry.length);
        base = carryStart;
      }
      while (next < cols && starts[next] + n <= base + data3.length) {
        compute(starts[next], data3, base);
        next += 1;
      }
      const keepFrom = Math.max(base, base + data3.length - (n - 1));
      const keepTo = base + data3.length;
      if (keepTo > keepFrom) {
        carry = data3.slice(keepFrom - base, keepTo - base);
        carryStart = keepFrom;
      } else {
        carry = new Float32Array(0);
        carryStart = keepTo;
      }
    },
    /** 收尾：剩余列用零补齐（音频比窗口短，或读取提前结束） */
    finish() {
      const empty = new Float32Array(0);
      while (next < cols) {
        compute(starts[next], empty, 0);
        next += 1;
      }
      return {
        columns: cols,
        bins,
        db,
        sampleRate: sampleRate2,
        fftSize: n,
        peak,
        floorDb,
        refDb: peak,
        seconds: usable / sampleRate2,
        binHz: sampleRate2 / 2 / bins,
        // 整段 RMS（dBFS）：0 = 满刻度
        rmsDb: sampleCount ? 10 * Math.log10(sumSquares / sampleCount + 1e-20) : -Infinity
      };
    }
  };
}
function bandLevel(spectro, centerHz, widthHz) {
  const { db, bins, binHz } = spectro;
  if (!bins) return null;
  const lo = Math.max(0, Math.floor((centerHz - widthHz / 2) / binHz));
  const hi = Math.min(bins - 1, Math.ceil((centerHz + widthHz / 2) / binHz));
  if (hi < lo) return null;
  let sum = 0;
  let count = 0;
  for (let c = 0; c < spectro.columns; c += 1) {
    const base = c * bins;
    for (let k = lo; k <= hi; k += 1) {
      sum += Math.pow(10, relDb(spectro, base + k) / 10);
      count += 1;
    }
  }
  if (!count) return null;
  return 10 * Math.log10(sum / count + 1e-30);
}
function bandwidthOf(spectro, dropDb = 50) {
  const { db, bins, columns, binHz } = spectro;
  if (!bins) return 0;
  for (let k = bins - 1; k >= 0; k -= 1) {
    let ok = false;
    for (let c = 0; c < columns; c += 1) {
      if (relDb(spectro, c * bins + k) > -dropDb) {
        ok = true;
        break;
      }
    }
    if (ok) return Math.round(k * binHz);
  }
  return 0;
}
var COMPARE_BANDS = [
  { f: 1e3, w: 640, label: "1k" },
  { f: 4e3, w: 2400, label: "4k" },
  { f: 8e3, w: 4e3, label: "8k" },
  { f: 12e3, w: 3e3, label: "12k" },
  { f: 16e3, w: 3e3, label: "16k" },
  { f: 2e4, w: 3e3, label: "20k" },
  { f: 3e4, w: 4e3, label: "30k" },
  { f: 4e4, w: 4e3, label: "40k" }
];
function summarize(spectro) {
  const bands2 = COMPARE_BANDS.map((b) => ({ ...b, db: bandLevel(spectro, b.f, b.w) }));
  const mid = bands2.filter((b) => b.f <= 4e3 && Number.isFinite(b.db)).map((b) => b.db);
  const high = bands2.filter((b) => b.f >= 16e3 && Number.isFinite(b.db)).map((b) => b.db);
  const avg = (list) => list.length ? list.reduce((a, b) => a + b, 0) / list.length : null;
  const tilt = mid.length && high.length ? avg(high) - avg(mid) : null;
  return {
    bands: bands2,
    tilt,
    bandwidth: bandwidthOf(spectro),
    seconds: spectro.seconds,
    sampleRate: spectro.sampleRate
  };
}
function pcm16ToFloat(buf, out) {
  const view = new DataView(buf.buffer ?? buf, buf.byteOffset ?? 0, buf.byteLength ?? buf.length);
  const n = Math.floor(view.byteLength / 2);
  const dst = out && out.length >= n ? out : new Float32Array(n);
  for (let i = 0; i < n; i += 1) dst[i] = view.getInt16(i * 2, true) / 32768;
  return dst.length === n ? dst : dst.subarray(0, n);
}

// node_modules/simple-yenc/dist/esm.js
var t = (t2, n = 4294967295, e2 = 79764919) => {
  const r = new Int32Array(256);
  let o, s, i, c = n;
  for (o = 0; o < 256; o++) {
    for (i = o << 24, s = 8; s > 0; --s) i = 2147483648 & i ? i << 1 ^ e2 : i << 1;
    r[o] = i;
  }
  for (o = 0; o < t2.length; o++) c = c << 8 ^ r[255 & (c >> 24 ^ t2[o])];
  return c;
};
var e = (n, e2 = t) => {
  const r = (t2) => new Uint8Array(t2.length / 2).map(((n2, e3) => parseInt(t2.substring(2 * e3, 2 * (e3 + 1)), 16))), o = (t2) => r(t2)[0], s = /* @__PURE__ */ new Map();
  [, 8364, , 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, , 381, , , 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, , 382, 376].forEach(((t2, n2) => s.set(t2, n2)));
  const i = new Uint8Array(n.length);
  let c, a, l, f = false, g = 0, h2 = 42, p = n.length > 13 && "dynEncode" === n.substring(0, 9), u = 0;
  p && (u = 11, a = o(n.substring(9, u)), a <= 1 && (u += 2, h2 = o(n.substring(11, u))), 1 === a && (u += 8, l = ((t2) => new DataView(r(t2).buffer).getInt32(0, true))(n.substring(13, u))));
  const d = 256 - h2;
  for (let t2 = u; t2 < n.length; t2++) if (c = n.charCodeAt(t2), 61 !== c || f) {
    if (92 === c && t2 < n.length - 5 && p) {
      const e3 = n.charCodeAt(t2 + 1);
      117 !== e3 && 85 !== e3 || (c = parseInt(n.substring(t2 + 2, t2 + 6), 16), t2 += 5);
    }
    if (c > 255) {
      const t3 = s.get(c);
      t3 && (c = t3 + 127);
    }
    f && (f = false, c -= 64), i[g++] = c < h2 && c > 0 ? c + d : c - h2;
  } else f = true;
  const m = i.subarray(0, g);
  if (p && 1 === a) {
    const t2 = e2(m);
    if (t2 !== l) {
      const n2 = "Decode failed crc32 validation";
      throw console.error("`simple-yenc`\n", n2 + "\n", "Expected: " + l + "; Got: " + t2 + "\n", "Visit https://github.com/eshaz/simple-yenc for more information"), Error(n2);
    }
  }
  return m;
};

// node_modules/@wasm-audio-decoders/common/src/WASMAudioDecoderCommon.js
function WASMAudioDecoderCommon() {
  const uint8Array2 = Uint8Array;
  const float32Array = Float32Array;
  if (!WASMAudioDecoderCommon.modules) {
    Object.defineProperties(WASMAudioDecoderCommon, {
      modules: {
        value: /* @__PURE__ */ new WeakMap()
      },
      setModule: {
        value(Ref, module) {
          WASMAudioDecoderCommon.modules.set(Ref, Promise.resolve(module));
        }
      },
      getModule: {
        value(Ref, wasmString) {
          let module = WASMAudioDecoderCommon.modules.get(Ref);
          if (!module) {
            if (!wasmString) {
              wasmString = Ref.wasm;
              module = WASMAudioDecoderCommon.inflateDynEncodeString(
                wasmString
              ).then((data3) => WebAssembly.compile(data3));
            } else {
              module = WebAssembly.compile(e(wasmString));
            }
            WASMAudioDecoderCommon.modules.set(Ref, module);
          }
          return module;
        }
      },
      concatFloat32: {
        value(buffers, length2) {
          let ret = new float32Array(length2), i = 0, offset = 0;
          while (i < buffers.length) {
            ret.set(buffers[i], offset);
            offset += buffers[i++].length;
          }
          return ret;
        }
      },
      getDecodedAudio: {
        value: (errors, channelData, samplesDecoded, sampleRate2, bitDepth2) => ({
          errors,
          channelData,
          samplesDecoded,
          sampleRate: sampleRate2,
          bitDepth: bitDepth2
        })
      },
      getDecodedAudioMultiChannel: {
        value(errors, input, channelsDecoded, samplesDecoded, sampleRate2, bitDepth2) {
          let channelData = [], i, j;
          for (i = 0; i < channelsDecoded; i++) {
            const channel2 = [];
            for (j = 0; j < input.length; ) channel2.push(input[j++][i] || []);
            channelData.push(
              WASMAudioDecoderCommon.concatFloat32(channel2, samplesDecoded)
            );
          }
          return WASMAudioDecoderCommon.getDecodedAudio(
            errors,
            channelData,
            samplesDecoded,
            sampleRate2,
            bitDepth2
          );
        }
      },
      /*
       ******************
       * Compression Code
       ******************
       */
      inflateDynEncodeString: {
        value(source) {
          source = e(source);
          return new Promise((resolve) => {
            const puffString = String.raw`dynEncode012804c7886d()((()>+*§§)§,§§§§)§+§§§)§+.-()(*)-+)(.7*§)i¸¸,3§(i¸¸,3/G+.¡*(,(,3+)2å:-),§H(P*DI*H(P*@I++hH)H*r,hH(H(P*<J,i)^*<H,H(P*4U((I-H(H*i0J,^*DH+H-H*I+H,I*4)33H(H*H)^*DH(H+H)^*@H+i§H)i§3æ*).§K(iHI/+§H,iHn,§H+i(H+i(rCJ0I,H*I-+hH,,hH(H-V)(i)J.H.W)(i)c)(H,i)I,H-i*I-4)33i(I.*hH(V)(H+n5(H(i*I-i(I,i)I.+hH,i*J+iHn,hi(I-i*I,+hH,H/H-c)(H,iFn,hi(I,+hH,H0n5-H*V)(J(,hH/H(i)J(H(V)(J(i)c)(H)H(i)H,c)(3H*i*I*H,i)I,4(3(-H(H,W)(H-I-H,i*I,4)3(3(3H,H-I1H+I,H.i)H1V)(J.i(v5(33H.-H(H,i(c)(H,i*I,4)333)-§i*I*+§H*iHn,hi73H,H(i)8(H+J+H)P*(H*V)(J-r,§H)P*,H.i)H+H,i)V)(-H*i*I*H+i)I+H-H.I.H,H-i)I,4)333Ã+)-§iø7i(^*(iü7I,*h+hH+iDn,h*hilI+i)I,+hH+,hH+iô7H,c)(i)H+i´8W)(H,I,H+i*I+4)-+hH(H)8*J-i(p5.*h*h*hH-i')u,hH(P*(J+,hH(P*0J,H(P*,n50H+H,H-b((3H(P*0i)I.4)3H-i¨*n5*H-iÅ*s,hi73H-i)J+V)&+I,H(H+V)æ,8(I.H(H*8*J-i(p51H-i)J+i¸7V)(H(H+iø7V)(8(J/H(P*0J+s,hi73H+H,H.J,I.H(P*(m5(H.H(P*,s5.+hH,m5*H(P*(J.H+H.H+H/U((b((H(H(P*0i)J+^*0H,i)I,4(3(3H(H.^*03H-i¨*o5)33i(73(3(3-H,H+i)c)(H,i*I,H+i)I+4)33i)I-3H-3!2)0§K(i2J,L(H,H(^*(H,H*^*4H,i(^*0H,i(^*DH,j(_*<H,H)P*(^*,H,H+P*(^*8*h*h+hH,i)8(I3i§I**h*h*h*h*h*h*hH,i*8(6+(),03H,j(_*@i*I-H,P*<J.i,J(H,P*8J/s50H,H.i+J0^*<i¦I*H.H,P*4J1J.U(*H.U((J2i')o5/H.U()I.H,H(^*<H0H1U((H.i0J.i§i0i')o5/H/H.H2J*H(J.q50H,P*0J/H*I-H,P*(J0,hH,P*,H-q,hi)I-423+hH*m5+H/H0H(H1U((b((H/i)I/H(i)I(H*i)I*4(3(3H,H.^*<H,H-^*04*3iØ1U((5+i(I(i¨7i1^*(i$6iè1^*(i°7iè6^*(i¬7iÈ6^*(+hH(iÈ*n,hiÈ*I(+hH(i¨,n,hi¨,I(+hH(iØ,n,hiØ,I(+hH(iè,o,hH,i-H(i0c)(H(i*I(4)33iè1i1H,i-iÈ*8)Bi(I(+hH(ido,hH,i-H(i-c)(H(i*I(4)33iÈ6iè6H,i-iF8)BiØ1i)b((41-H,i-H(i/c)(H(i*I(4)3(3(-H,i-H(i1c)(H(i*I(4)3(3(-H,i-H(i0c)(H(i*I(4)3(3(3H,H/^*0H,H(^*<3i(I*4*3H,H,i¸)^*TH,H,iø-^*PH,H,iX^*LH,H,i(^*HH,i-8(I(H,i-8(I-i¥I*H,i,8(I.H(iErH-iEr5)H(i©*I1H-i)I0i(i;H.i,J(i(H(i(rCJ(J*H*i;sCI*i¨1I-H(I/+hH/,hH,i-H-V)(i)H,i+8(c)(H/i)I/H-i*I-H*i)I*4)-H(i)i¨1I/+hH(H*o,hH,i-H/V)(i)i(c)(H/i*I/H(i)I(4)33i¤I*H,iø-H,i¸)H,i-i;8)5+H0H1I2i(I-+hH-H2p,hH,H,iP8*J*i(p5-H*i7u,hH,i-H-i)H*c)(H-i)I-4*3i(I/i+I.i+I(*h*h*hH*i86*(*)3H-m,hi£I*403H-i)H,W)-I/i*I(4)3i3I.i/I(3H2H,H(8(H.J(H-J.p,hi¢I*4.3H,i-H-i)I*+hH(,hH*H/c)(H*i*I*H(i)I(4)-H.I-4+3(3(33H,W)1m,hiI*4,3H,iø-H,i¸)H,i-H18)J(,hi¡I*H(i(p5,H1H,V)ú-H,V)ø-o5,3H,i(H,iXH,i-H1i)H08)J(,hi I*H(i(p5,H0H,V)H,V)o5,3H,H,iPH,iH8+I*4+3(3(3H,i$6i¬78+I*3H*H3m5(3i)I-H*i(r5)3H)H,P*0^*(H+H,P*<^*(H*I-3H,i2L(H-33Á)+(i¨03b+(,(-(.(/(0(1(2(3(5(7(9(;(?(C(G(K(S([(c(k({(((«(Ë(ë((*)(iø03O)()()()(*(*(*(*(+(+(+(+(,(,(,(,(-(-(-(-(i¨13M8(9(:(((0(/(1(.(2(-(3(,(4(+(5(*(6()(7(T7*S7US0U `;
            WASMAudioDecoderCommon.getModule(WASMAudioDecoderCommon, puffString).then((wasm) => WebAssembly.instantiate(wasm, {})).then(({ exports }) => {
              const instanceExports = new Map(Object.entries(exports));
              const puff = instanceExports.get("puff");
              const memory = instanceExports.get("memory")["buffer"];
              const dataArray = new uint8Array2(memory);
              const heapView = new DataView(memory);
              let heapPos = instanceExports.get("__heap_base");
              const sourceLength = source.length;
              const sourceLengthPtr = heapPos;
              heapPos += 4;
              heapView.setInt32(sourceLengthPtr, sourceLength, true);
              const sourcePtr = heapPos;
              heapPos += sourceLength;
              dataArray.set(source, sourcePtr);
              const destLengthPtr = heapPos;
              heapPos += 4;
              heapView.setInt32(
                destLengthPtr,
                dataArray.byteLength - heapPos,
                true
              );
              puff(heapPos, destLengthPtr, sourcePtr, sourceLengthPtr);
              resolve(
                dataArray.slice(
                  heapPos,
                  heapPos + heapView.getInt32(destLengthPtr, true)
                )
              );
            });
          });
        }
      }
    });
  }
  Object.defineProperty(this, "wasm", {
    enumerable: true,
    get: () => this._wasm
  });
  this.getOutputChannels = (outputData, channelsDecoded, samplesDecoded) => {
    let output = [], i = 0;
    while (i < channelsDecoded)
      output.push(
        outputData.slice(
          i * samplesDecoded,
          i++ * samplesDecoded + samplesDecoded
        )
      );
    return output;
  };
  this.allocateTypedArray = (len, TypedArray, setPointer = true) => {
    const ptr = this._wasm.malloc(TypedArray.BYTES_PER_ELEMENT * len);
    if (setPointer) this._pointers.add(ptr);
    return {
      ptr,
      len,
      buf: new TypedArray(this._wasm.HEAP, ptr, len)
    };
  };
  this.free = () => {
    this._pointers.forEach((ptr) => {
      this._wasm.free(ptr);
    });
    this._pointers.clear();
  };
  this.codeToString = (ptr) => {
    const characters = [], heap = new Uint8Array(this._wasm.HEAP);
    for (let character = heap[ptr]; character !== 0; character = heap[++ptr])
      characters.push(character);
    return String.fromCharCode.apply(null, characters);
  };
  this.addError = (errors, message, frameLength2, frameNumber2, inputBytes, outputSamples) => {
    errors.push({
      message,
      frameLength: frameLength2,
      frameNumber: frameNumber2,
      inputBytes,
      outputSamples
    });
  };
  this.instantiate = (_EmscriptenWASM, _module) => {
    if (_module) WASMAudioDecoderCommon.setModule(_EmscriptenWASM, _module);
    this._wasm = new _EmscriptenWASM(WASMAudioDecoderCommon).instantiate();
    this._pointers = /* @__PURE__ */ new Set();
    return this._wasm.ready.then(() => this);
  };
}

// node_modules/@wasm-audio-decoders/common/src/WASMAudioDecoderWorker.js
var import_web_worker = __toESM(require_browser(), 1);
var getWorker = () => globalThis.Worker || import_web_worker.default;
var WASMAudioDecoderWorker = class extends getWorker() {
  constructor(options, name, Decoder, EmscriptenWASM3) {
    if (!WASMAudioDecoderCommon.modules) new WASMAudioDecoderCommon();
    let source = WASMAudioDecoderCommon.modules.get(Decoder);
    if (!source) {
      let type = "text/javascript", isNode, webworkerSourceCode = `'use strict';(${((_Decoder, _WASMAudioDecoderCommon, _EmscriptenWASM) => {
        let decoder, moduleResolve, modulePromise = new Promise((resolve) => {
          moduleResolve = resolve;
        });
        self.onmessage = ({ data: { id, command, data: data3 } }) => {
          let messagePromise = modulePromise, messagePayload = { id }, transferList;
          if (command === "init") {
            Object.defineProperties(_Decoder, {
              WASMAudioDecoderCommon: { value: _WASMAudioDecoderCommon },
              EmscriptenWASM: { value: _EmscriptenWASM },
              module: { value: data3.module },
              isWebWorker: { value: true }
            });
            decoder = new _Decoder(data3.options);
            moduleResolve();
          } else if (command === "free") {
            decoder.free();
          } else if (command === "ready") {
            messagePromise = messagePromise.then(() => decoder.ready);
          } else if (command === "reset") {
            messagePromise = messagePromise.then(() => decoder.reset());
          } else {
            Object.assign(
              messagePayload,
              decoder[command](
                // detach buffers
                Array.isArray(data3) ? data3.map((data4) => new Uint8Array(data4)) : new Uint8Array(data3)
              )
            );
            transferList = messagePayload.channelData ? messagePayload.channelData.map((channel2) => channel2.buffer) : [];
          }
          messagePromise.then(
            () => self.postMessage(messagePayload, transferList)
          );
        };
      }).toString()})(${Decoder}, ${WASMAudioDecoderCommon}, ${EmscriptenWASM3})`;
      try {
        isNode = typeof process.versions.node !== "undefined";
      } catch {
      }
      source = isNode ? `data:${type};base64,${Buffer.from(webworkerSourceCode).toString(
        "base64"
      )}` : URL.createObjectURL(new Blob([webworkerSourceCode], { type }));
      WASMAudioDecoderCommon.modules.set(Decoder, source);
    }
    super(source, { name });
    this._id = Number.MIN_SAFE_INTEGER;
    this._enqueuedOperations = /* @__PURE__ */ new Map();
    this.onmessage = ({ data: data3 }) => {
      const { id, ...rest } = data3;
      this._enqueuedOperations.get(id)(rest);
      this._enqueuedOperations.delete(id);
    };
    new EmscriptenWASM3(WASMAudioDecoderCommon).getModule().then((module) => {
      this.postToDecoder("init", { module, options });
    });
  }
  async postToDecoder(command, data3) {
    return new Promise((resolve) => {
      this.postMessage({
        command,
        id: this._id,
        data: data3
      });
      this._enqueuedOperations.set(this._id++, resolve);
    });
  }
  get ready() {
    return this.postToDecoder("ready");
  }
  async free() {
    await this.postToDecoder("free").finally(() => {
      this.terminate();
    });
  }
  async reset() {
    await this.postToDecoder("reset");
  }
};

// node_modules/@wasm-audio-decoders/common/src/utilities.js
var assignNames = (Class, name) => {
  Object.defineProperty(Class, "name", { value: name });
};

// node_modules/codec-parser/src/constants.js
var symbol = Symbol;
var mappingJoin = ", ";
var channelMappings = (() => {
  const front = "front";
  const side = "side";
  const rear = "rear";
  const left = "left";
  const center = "center";
  const right = "right";
  return ["", front + " ", side + " ", rear + " "].map(
    (x) => [
      [left, right],
      [left, right, center],
      [left, center, right],
      [center, left, right],
      [center]
    ].flatMap((y) => y.map((z) => x + z).join(mappingJoin))
  );
})();
var lfe = "LFE";
var monophonic = "monophonic (mono)";
var stereo = "stereo";
var surround = "surround";
var getChannelMapping = (channelCount, ...mappings) => `${[
  monophonic,
  stereo,
  `linear ${surround}`,
  "quadraphonic",
  `5.0 ${surround}`,
  `5.1 ${surround}`,
  `6.1 ${surround}`,
  `7.1 ${surround}`
][channelCount - 1]} (${mappings.join(mappingJoin)})`;
var vorbisOpusChannelMapping = [
  monophonic,
  getChannelMapping(2, channelMappings[0][0]),
  getChannelMapping(3, channelMappings[0][2]),
  getChannelMapping(4, channelMappings[1][0], channelMappings[3][0]),
  getChannelMapping(5, channelMappings[1][2], channelMappings[3][0]),
  getChannelMapping(6, channelMappings[1][2], channelMappings[3][0], lfe),
  getChannelMapping(7, channelMappings[1][2], channelMappings[2][0], channelMappings[3][4], lfe),
  getChannelMapping(8, channelMappings[1][2], channelMappings[2][0], channelMappings[3][0], lfe)
];
var rate192000 = 192e3;
var rate176400 = 176400;
var rate96000 = 96e3;
var rate88200 = 88200;
var rate64000 = 64e3;
var rate48000 = 48e3;
var rate44100 = 44100;
var rate32000 = 32e3;
var rate24000 = 24e3;
var rate22050 = 22050;
var rate16000 = 16e3;
var rate12000 = 12e3;
var rate11025 = 11025;
var rate8000 = 8e3;
var rate7350 = 7350;
var absoluteGranulePosition = "absoluteGranulePosition";
var bandwidth = "bandwidth";
var bitDepth = "bitDepth";
var bitrate = "bitrate";
var bitrateMaximum = bitrate + "Maximum";
var bitrateMinimum = bitrate + "Minimum";
var bitrateNominal = bitrate + "Nominal";
var buffer = "buffer";
var bufferFullness = buffer + "Fullness";
var codec = "codec";
var codecFrames = codec + "Frames";
var coupledStreamCount = "coupledStreamCount";
var crc = "crc";
var crc16 = crc + "16";
var crc32 = crc + "32";
var data = "data";
var description = "description";
var duration = "duration";
var emphasis = "emphasis";
var hasOpusPadding = "hasOpusPadding";
var header = "header";
var isContinuedPacket = "isContinuedPacket";
var isCopyrighted = "isCopyrighted";
var isFirstPage = "isFirstPage";
var isHome = "isHome";
var isLastPage = "isLastPage";
var isOriginal = "isOriginal";
var isPrivate = "isPrivate";
var isVbr = "isVbr";
var layer = "layer";
var length = "length";
var mode = "mode";
var modeExtension = mode + "Extension";
var mpeg = "mpeg";
var mpegVersion = mpeg + "Version";
var numberAACFrames = "numberAACFrames";
var outputGain = "outputGain";
var preSkip = "preSkip";
var profile = "profile";
var profileBits = symbol();
var protection = "protection";
var rawData = "rawData";
var segments = "segments";
var subarray = "subarray";
var version = "version";
var vorbis = "vorbis";
var vorbisComments = vorbis + "Comments";
var vorbisSetup = vorbis + "Setup";
var block = "block";
var blockingStrategy = block + "ingStrategy";
var blockingStrategyBits = symbol();
var blockSize = block + "Size";
var blocksize0 = block + "size0";
var blocksize1 = block + "size1";
var blockSizeBits = symbol();
var channel = "channel";
var channelMappingFamily = channel + "MappingFamily";
var channelMappingTable = channel + "MappingTable";
var channelMode = channel + "Mode";
var channelModeBits = symbol();
var channels = channel + "s";
var copyright = "copyright";
var copyrightId = copyright + "Id";
var copyrightIdStart = copyright + "IdStart";
var frame = "frame";
var frameCount = frame + "Count";
var frameLength = frame + "Length";
var Number2 = "Number";
var frameNumber = frame + Number2;
var framePadding = frame + "Padding";
var frameSize = frame + "Size";
var Rate = "Rate";
var inputSampleRate = "inputSample" + Rate;
var page = "page";
var pageChecksum = page + "Checksum";
var pageSegmentBytes = symbol();
var pageSegmentTable = page + "SegmentTable";
var pageSequenceNumber = page + "Sequence" + Number2;
var sample = "sample";
var sampleNumber = sample + Number2;
var sampleRate = sample + Rate;
var sampleRateBits = symbol();
var samples = sample + "s";
var stream = "stream";
var streamCount = stream + "Count";
var streamInfo = stream + "Info";
var streamSerialNumber = stream + "Serial" + Number2;
var streamStructureVersion = stream + "StructureVersion";
var total = "total";
var totalBytesOut = total + "BytesOut";
var totalDuration = total + "Duration";
var totalSamples = total + "Samples";
var readRawData = symbol();
var incrementRawData = symbol();
var mapCodecFrameStats = symbol();
var mapFrameStats = symbol();
var logWarning = symbol();
var logError2 = symbol();
var syncFrame = symbol();
var fixedLengthFrameSync = symbol();
var getHeader = symbol();
var setHeader = symbol();
var getFrame = symbol();
var parseFrame = symbol();
var parseOggPage = symbol();
var checkCodecUpdate = symbol();
var reset = symbol();
var enable = symbol();
var getHeaderFromUint8Array = symbol();
var checkFrameFooterCrc16 = symbol();
var uint8Array = Uint8Array;
var dataView = DataView;
var reserved = "reserved";
var bad = "bad";
var free = "free";
var none = "none";
var sixteenBitCRC = "16bit CRC";

// node_modules/codec-parser/src/utilities.js
var getCrcTable = (crcTable, crcInitialValueFunction, crcFunction) => {
  for (let byte = 0; byte < crcTable[length]; byte++) {
    let crc2 = crcInitialValueFunction(byte);
    for (let bit = 8; bit > 0; bit--) crc2 = crcFunction(crc2);
    crcTable[byte] = crc2;
  }
  return crcTable;
};
var crc8Table = getCrcTable(
  new uint8Array(256),
  (b) => b,
  (crc2) => crc2 & 128 ? 7 ^ crc2 << 1 : crc2 << 1
);
var flacCrc16Table = [
  getCrcTable(
    new Uint16Array(256),
    (b) => b << 8,
    (crc2) => crc2 << 1 ^ (crc2 & 1 << 15 ? 32773 : 0)
  )
];
var crc32Table = [
  getCrcTable(
    new Uint32Array(256),
    (b) => b,
    (crc2) => crc2 >>> 1 ^ (crc2 & 1) * 3988292384
  )
];
for (let i = 0; i < 15; i++) {
  flacCrc16Table.push(new Uint16Array(256));
  crc32Table.push(new Uint32Array(256));
  for (let j = 0; j <= 255; j++) {
    flacCrc16Table[i + 1][j] = flacCrc16Table[0][flacCrc16Table[i][j] >>> 8] ^ flacCrc16Table[i][j] << 8;
    crc32Table[i + 1][j] = crc32Table[i][j] >>> 8 ^ crc32Table[0][crc32Table[i][j] & 255];
  }
}
var crc8 = (data3) => {
  let crc2 = 0;
  const dataLength = data3[length];
  for (let i = 0; i !== dataLength; i++) crc2 = crc8Table[crc2 ^ data3[i]];
  return crc2;
};
var flacCrc16 = (data3) => {
  const dataLength = data3[length];
  const crcChunkSize = dataLength - 16;
  let crc2 = 0;
  let i = 0;
  while (i <= crcChunkSize) {
    crc2 ^= data3[i++] << 8 | data3[i++];
    crc2 = flacCrc16Table[15][crc2 >> 8] ^ flacCrc16Table[14][crc2 & 255] ^ flacCrc16Table[13][data3[i++]] ^ flacCrc16Table[12][data3[i++]] ^ flacCrc16Table[11][data3[i++]] ^ flacCrc16Table[10][data3[i++]] ^ flacCrc16Table[9][data3[i++]] ^ flacCrc16Table[8][data3[i++]] ^ flacCrc16Table[7][data3[i++]] ^ flacCrc16Table[6][data3[i++]] ^ flacCrc16Table[5][data3[i++]] ^ flacCrc16Table[4][data3[i++]] ^ flacCrc16Table[3][data3[i++]] ^ flacCrc16Table[2][data3[i++]] ^ flacCrc16Table[1][data3[i++]] ^ flacCrc16Table[0][data3[i++]];
  }
  while (i !== dataLength)
    crc2 = (crc2 & 255) << 8 ^ flacCrc16Table[0][crc2 >> 8 ^ data3[i++]];
  return crc2;
};
var crc32Function = (data3) => {
  const dataLength = data3[length];
  const crcChunkSize = dataLength - 16;
  let crc2 = 0;
  let i = 0;
  while (i <= crcChunkSize)
    crc2 = crc32Table[15][(data3[i++] ^ crc2) & 255] ^ crc32Table[14][(data3[i++] ^ crc2 >>> 8) & 255] ^ crc32Table[13][(data3[i++] ^ crc2 >>> 16) & 255] ^ crc32Table[12][data3[i++] ^ crc2 >>> 24] ^ crc32Table[11][data3[i++]] ^ crc32Table[10][data3[i++]] ^ crc32Table[9][data3[i++]] ^ crc32Table[8][data3[i++]] ^ crc32Table[7][data3[i++]] ^ crc32Table[6][data3[i++]] ^ crc32Table[5][data3[i++]] ^ crc32Table[4][data3[i++]] ^ crc32Table[3][data3[i++]] ^ crc32Table[2][data3[i++]] ^ crc32Table[1][data3[i++]] ^ crc32Table[0][data3[i++]];
  while (i !== dataLength)
    crc2 = crc32Table[0][(crc2 ^ data3[i++]) & 255] ^ crc2 >>> 8;
  return crc2 ^ -1;
};
var concatBuffers = (...buffers) => {
  const buffer2 = new uint8Array(
    buffers.reduce((acc, buf) => acc + buf[length], 0)
  );
  buffers.reduce((offset, buf) => {
    buffer2.set(buf, offset);
    return offset + buf[length];
  }, 0);
  return buffer2;
};
var bytesToString = (bytes) => String.fromCharCode(...bytes);
var reverseTable = [0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15];
var reverse = (val) => reverseTable[val & 15] << 4 | reverseTable[val >> 4];
var BitReader = class {
  constructor(data3) {
    this._data = data3;
    this._pos = data3[length] * 8;
  }
  set position(position) {
    this._pos = position;
  }
  get position() {
    return this._pos;
  }
  read(bits) {
    const byte = Math.floor(this._pos / 8);
    const bit = this._pos % 8;
    this._pos -= bits;
    const window = (reverse(this._data[byte - 1]) << 8) + reverse(this._data[byte]);
    return window >> 7 - bit & 255;
  }
};
var readInt64le = (view, offset) => {
  try {
    return view.getBigInt64(offset, true);
  } catch {
    const sign = view.getUint8(offset + 7) & 128 ? -1 : 1;
    let firstPart = view.getUint32(offset, true);
    let secondPart = view.getUint32(offset + 4, true);
    if (sign === -1) {
      firstPart = ~firstPart + 1;
      secondPart = ~secondPart + 1;
    }
    if (secondPart > 1048575) {
      console.warn("This platform does not support BigInt");
    }
    return sign * (firstPart + secondPart * 2 ** 32);
  }
};

// node_modules/codec-parser/src/codecs/HeaderCache.js
var HeaderCache = class {
  constructor(onCodecHeader, onCodecUpdate) {
    this._onCodecHeader = onCodecHeader;
    this._onCodecUpdate = onCodecUpdate;
    this[reset]();
  }
  [enable]() {
    this._isEnabled = true;
  }
  [reset]() {
    this._headerCache = /* @__PURE__ */ new Map();
    this._codecUpdateData = /* @__PURE__ */ new WeakMap();
    this._codecHeaderSent = false;
    this._codecShouldUpdate = false;
    this._bitrate = null;
    this._isEnabled = false;
  }
  [checkCodecUpdate](bitrate2, totalDuration2) {
    if (this._onCodecUpdate) {
      if (this._bitrate !== bitrate2) {
        this._bitrate = bitrate2;
        this._codecShouldUpdate = true;
      }
      const codecData = this._codecUpdateData.get(
        this._headerCache.get(this._currentHeader)
      );
      if (this._codecShouldUpdate && codecData) {
        this._onCodecUpdate(
          {
            bitrate: bitrate2,
            ...codecData
          },
          totalDuration2
        );
      }
      this._codecShouldUpdate = false;
    }
  }
  [getHeader](key) {
    const header2 = this._headerCache.get(key);
    if (header2) {
      this._updateCurrentHeader(key);
    }
    return header2;
  }
  [setHeader](key, header2, codecUpdateFields) {
    if (this._isEnabled) {
      if (!this._codecHeaderSent) {
        this._onCodecHeader({ ...header2 });
        this._codecHeaderSent = true;
      }
      this._updateCurrentHeader(key);
      this._headerCache.set(key, header2);
      this._codecUpdateData.set(header2, codecUpdateFields);
    }
  }
  _updateCurrentHeader(key) {
    if (this._onCodecUpdate && key !== this._currentHeader) {
      this._codecShouldUpdate = true;
      this._currentHeader = key;
    }
  }
};

// node_modules/codec-parser/src/globals.js
var headerStore = /* @__PURE__ */ new WeakMap();
var frameStore = /* @__PURE__ */ new WeakMap();

// node_modules/codec-parser/src/codecs/Parser.js
var Parser = class {
  constructor(codecParser, headerCache) {
    this._codecParser = codecParser;
    this._headerCache = headerCache;
  }
  *[syncFrame]() {
    let frameData;
    do {
      frameData = yield* this.Frame[getFrame](
        this._codecParser,
        this._headerCache,
        0
      );
      if (frameData) return frameData;
      this._codecParser[incrementRawData](1);
    } while (true);
  }
  /**
   * @description Searches for Frames within bytes containing a sequence of known codec frames.
   * @param {boolean} ignoreNextFrame Set to true to return frames even if the next frame may not exist at the expected location
   * @returns {Frame}
   */
  *[fixedLengthFrameSync](ignoreNextFrame) {
    let frameData = yield* this[syncFrame]();
    const frameLength2 = frameStore.get(frameData)[length];
    if (ignoreNextFrame || this._codecParser._flushing || // check if there is a frame right after this one
    (yield* this.Header[getHeader](
      this._codecParser,
      this._headerCache,
      frameLength2
    ))) {
      this._headerCache[enable]();
      this._codecParser[incrementRawData](frameLength2);
      this._codecParser[mapFrameStats](frameData);
      return frameData;
    }
    this._codecParser[logWarning](
      `Missing ${frame} at ${frameLength2} bytes from current position.`,
      `Dropping current ${frame} and trying again.`
    );
    this._headerCache[reset]();
    this._codecParser[incrementRawData](1);
  }
};

// node_modules/codec-parser/src/containers/Frame.js
var Frame = class {
  constructor(headerValue, dataValue) {
    frameStore.set(this, { [header]: headerValue });
    this[data] = dataValue;
  }
};

// node_modules/codec-parser/src/codecs/CodecFrame.js
var CodecFrame = class extends Frame {
  static *[getFrame](Header, Frame2, codecParser, headerCache, readOffset) {
    const headerValue = yield* Header[getHeader](
      codecParser,
      headerCache,
      readOffset
    );
    if (headerValue) {
      const frameLengthValue = headerStore.get(headerValue)[frameLength];
      const samplesValue = headerStore.get(headerValue)[samples];
      const frame2 = (yield* codecParser[readRawData](
        frameLengthValue,
        readOffset
      ))[subarray](0, frameLengthValue);
      return new Frame2(headerValue, frame2, samplesValue);
    } else {
      return null;
    }
  }
  constructor(headerValue, dataValue, samplesValue) {
    super(headerValue, dataValue);
    this[header] = headerValue;
    this[samples] = samplesValue;
    this[duration] = samplesValue / headerValue[sampleRate] * 1e3;
    this[frameNumber] = null;
    this[totalBytesOut] = null;
    this[totalSamples] = null;
    this[totalDuration] = null;
    frameStore.get(this)[length] = dataValue[length];
  }
};

// node_modules/codec-parser/src/metadata/ID3v2.js
var unsynchronizationFlag = "unsynchronizationFlag";
var extendedHeaderFlag = "extendedHeaderFlag";
var experimentalFlag = "experimentalFlag";
var footerPresent = "footerPresent";
var ID3v2 = class _ID3v2 {
  static *getID3v2Header(codecParser, headerCache, readOffset) {
    const headerLength = 10;
    const header2 = {};
    let data3 = yield* codecParser[readRawData](3, readOffset);
    if (data3[0] !== 73 || data3[1] !== 68 || data3[2] !== 51) return null;
    data3 = yield* codecParser[readRawData](headerLength, readOffset);
    header2[version] = `id3v2.${data3[3]}.${data3[4]}`;
    if (data3[5] & 15) return null;
    header2[unsynchronizationFlag] = !!(data3[5] & 128);
    header2[extendedHeaderFlag] = !!(data3[5] & 64);
    header2[experimentalFlag] = !!(data3[5] & 32);
    header2[footerPresent] = !!(data3[5] & 16);
    if (data3[6] & 128 || data3[7] & 128 || data3[8] & 128 || data3[9] & 128)
      return null;
    const dataLength = data3[6] << 21 | data3[7] << 14 | data3[8] << 7 | data3[9];
    header2[length] = headerLength + dataLength;
    return new _ID3v2(header2);
  }
  constructor(header2) {
    this[version] = header2[version];
    this[unsynchronizationFlag] = header2[unsynchronizationFlag];
    this[extendedHeaderFlag] = header2[extendedHeaderFlag];
    this[experimentalFlag] = header2[experimentalFlag];
    this[footerPresent] = header2[footerPresent];
    this[length] = header2[length];
  }
};

// node_modules/codec-parser/src/codecs/CodecHeader.js
var CodecHeader = class {
  /**
   * @private
   */
  constructor(header2) {
    headerStore.set(this, header2);
    this[bitDepth] = header2[bitDepth];
    this[bitrate] = null;
    this[channels] = header2[channels];
    this[channelMode] = header2[channelMode];
    this[sampleRate] = header2[sampleRate];
  }
};

// node_modules/codec-parser/src/codecs/mpeg/MPEGHeader.js
var bitrateMatrix = {
  // bits | V1,L1 | V1,L2 | V1,L3 | V2,L1 | V2,L2 & L3
  0: [free, free, free, free, free],
  16: [32, 32, 32, 32, 8],
  // 0b00100000: [64,   48,  40,  48,  16,],
  // 0b00110000: [96,   56,  48,  56,  24,],
  // 0b01000000: [128,  64,  56,  64,  32,],
  // 0b01010000: [160,  80,  64,  80,  40,],
  // 0b01100000: [192,  96,  80,  96,  48,],
  // 0b01110000: [224, 112,  96, 112,  56,],
  // 0b10000000: [256, 128, 112, 128,  64,],
  // 0b10010000: [288, 160, 128, 144,  80,],
  // 0b10100000: [320, 192, 160, 160,  96,],
  // 0b10110000: [352, 224, 192, 176, 112,],
  // 0b11000000: [384, 256, 224, 192, 128,],
  // 0b11010000: [416, 320, 256, 224, 144,],
  // 0b11100000: [448, 384, 320, 256, 160,],
  240: [bad, bad, bad, bad, bad]
};
var calcBitrate = (idx, interval, intervalOffset) => 8 * ((idx + intervalOffset) % interval + interval) * (1 << (idx + intervalOffset) / interval) - 8 * interval * (interval / 8 | 0);
for (let i = 2; i < 15; i++)
  bitrateMatrix[i << 4] = [
    i * 32,
    //                V1,L1
    calcBitrate(i, 4, 0),
    //  V1,L2
    calcBitrate(i, 4, -1),
    // V1,L3
    calcBitrate(i, 8, 4),
    //  V2,L1
    calcBitrate(i, 8, 0)
    //  V2,L2 & L3
  ];
var v1Layer1 = 0;
var v1Layer2 = 1;
var v1Layer3 = 2;
var v2Layer1 = 3;
var v2Layer23 = 4;
var bands = "bands ";
var to31 = " to 31";
var layer12ModeExtensions = {
  0: bands + 4 + to31,
  16: bands + 8 + to31,
  32: bands + 12 + to31,
  48: bands + 16 + to31
};
var bitrateIndex = "bitrateIndex";
var v2 = "v2";
var v1 = "v1";
var intensityStereo = "Intensity stereo ";
var msStereo = ", MS stereo ";
var on = "on";
var off = "off";
var layer3ModeExtensions = {
  0: intensityStereo + off + msStereo + off,
  16: intensityStereo + on + msStereo + off,
  32: intensityStereo + off + msStereo + on,
  48: intensityStereo + on + msStereo + on
};
var layersValues = {
  0: { [description]: reserved },
  2: {
    [description]: "Layer III",
    [framePadding]: 1,
    [modeExtension]: layer3ModeExtensions,
    [v1]: {
      [bitrateIndex]: v1Layer3,
      [samples]: 1152
    },
    [v2]: {
      [bitrateIndex]: v2Layer23,
      [samples]: 576
    }
  },
  4: {
    [description]: "Layer II",
    [framePadding]: 1,
    [modeExtension]: layer12ModeExtensions,
    [samples]: 1152,
    [v1]: {
      [bitrateIndex]: v1Layer2
    },
    [v2]: {
      [bitrateIndex]: v2Layer23
    }
  },
  6: {
    [description]: "Layer I",
    [framePadding]: 4,
    [modeExtension]: layer12ModeExtensions,
    [samples]: 384,
    [v1]: {
      [bitrateIndex]: v1Layer1
    },
    [v2]: {
      [bitrateIndex]: v2Layer1
    }
  }
};
var mpegVersionDescription = "MPEG Version ";
var isoIec = "ISO/IEC ";
var mpegVersions = {
  0: {
    [description]: `${mpegVersionDescription}2.5 (later extension of MPEG 2)`,
    [layer]: v2,
    [sampleRate]: {
      0: rate11025,
      4: rate12000,
      8: rate8000,
      12: reserved
    }
  },
  8: { [description]: reserved },
  16: {
    [description]: `${mpegVersionDescription}2 (${isoIec}13818-3)`,
    [layer]: v2,
    [sampleRate]: {
      0: rate22050,
      4: rate24000,
      8: rate16000,
      12: reserved
    }
  },
  24: {
    [description]: `${mpegVersionDescription}1 (${isoIec}11172-3)`,
    [layer]: v1,
    [sampleRate]: {
      0: rate44100,
      4: rate48000,
      8: rate32000,
      12: reserved
    }
  },
  length
};
var protectionValues = {
  0: sixteenBitCRC,
  1: none
};
var emphasisValues = {
  0: none,
  1: "50/15 ms",
  2: reserved,
  3: "CCIT J.17"
};
var channelModes = {
  0: { [channels]: 2, [description]: stereo },
  64: { [channels]: 2, [description]: "joint " + stereo },
  128: { [channels]: 2, [description]: "dual channel" },
  192: { [channels]: 1, [description]: monophonic }
};
var MPEGHeader = class _MPEGHeader extends CodecHeader {
  static *[getHeader](codecParser, headerCache, readOffset) {
    const header2 = {};
    const id3v2Header = yield* ID3v2.getID3v2Header(
      codecParser,
      headerCache,
      readOffset
    );
    if (id3v2Header) {
      yield* codecParser[readRawData](id3v2Header[length], readOffset);
      codecParser[incrementRawData](id3v2Header[length]);
    }
    const data3 = yield* codecParser[readRawData](4, readOffset);
    const key = bytesToString(data3[subarray](0, 4));
    const cachedHeader = headerCache[getHeader](key);
    if (cachedHeader) return new _MPEGHeader(cachedHeader);
    if (data3[0] !== 255 || data3[1] < 224) return null;
    const mpegVersionValues2 = mpegVersions[data3[1] & 24];
    if (mpegVersionValues2[description] === reserved) return null;
    const layerBits = data3[1] & 6;
    if (layersValues[layerBits][description] === reserved) return null;
    const layerValues2 = {
      ...layersValues[layerBits],
      ...layersValues[layerBits][mpegVersionValues2[layer]]
    };
    header2[mpegVersion] = mpegVersionValues2[description];
    header2[layer] = layerValues2[description];
    header2[samples] = layerValues2[samples];
    header2[protection] = protectionValues[data3[1] & 1];
    header2[length] = 4;
    header2[bitrate] = bitrateMatrix[data3[2] & 240][layerValues2[bitrateIndex]];
    if (header2[bitrate] === bad) return null;
    header2[sampleRate] = mpegVersionValues2[sampleRate][data3[2] & 12];
    if (header2[sampleRate] === reserved) return null;
    header2[framePadding] = data3[2] & 2 && layerValues2[framePadding];
    header2[isPrivate] = !!(data3[2] & 1);
    header2[frameLength] = Math.floor(
      125 * header2[bitrate] * header2[samples] / header2[sampleRate] + header2[framePadding]
    );
    if (!header2[frameLength]) return null;
    const channelModeBits2 = data3[3] & 192;
    header2[channelMode] = channelModes[channelModeBits2][description];
    header2[channels] = channelModes[channelModeBits2][channels];
    header2[modeExtension] = layerValues2[modeExtension][data3[3] & 48];
    header2[isCopyrighted] = !!(data3[3] & 8);
    header2[isOriginal] = !!(data3[3] & 4);
    header2[emphasis] = emphasisValues[data3[3] & 3];
    if (header2[emphasis] === reserved) return null;
    header2[bitDepth] = 16;
    {
      const { length: length2, frameLength: frameLength2, samples: samples2, ...codecUpdateFields } = header2;
      headerCache[setHeader](key, header2, codecUpdateFields);
    }
    return new _MPEGHeader(header2);
  }
  /**
   * @private
   * Call MPEGHeader.getHeader(Array<Uint8>) to get instance
   */
  constructor(header2) {
    super(header2);
    this[bitrate] = header2[bitrate];
    this[emphasis] = header2[emphasis];
    this[framePadding] = header2[framePadding];
    this[isCopyrighted] = header2[isCopyrighted];
    this[isOriginal] = header2[isOriginal];
    this[isPrivate] = header2[isPrivate];
    this[layer] = header2[layer];
    this[modeExtension] = header2[modeExtension];
    this[mpegVersion] = header2[mpegVersion];
    this[protection] = header2[protection];
  }
};

// node_modules/codec-parser/src/codecs/mpeg/MPEGFrame.js
var MPEGFrame = class _MPEGFrame extends CodecFrame {
  static *[getFrame](codecParser, headerCache, readOffset) {
    return yield* super[getFrame](
      MPEGHeader,
      _MPEGFrame,
      codecParser,
      headerCache,
      readOffset
    );
  }
  constructor(header2, frame2, samples2) {
    super(header2, frame2, samples2);
  }
};

// node_modules/codec-parser/src/codecs/mpeg/MPEGParser.js
var MPEGParser = class extends Parser {
  constructor(codecParser, headerCache, onCodec) {
    super(codecParser, headerCache);
    this.Frame = MPEGFrame;
    this.Header = MPEGHeader;
    onCodec(this[codec]);
  }
  get [codec]() {
    return mpeg;
  }
  *[parseFrame]() {
    return yield* this[fixedLengthFrameSync]();
  }
};

// node_modules/codec-parser/src/codecs/aac/AACHeader.js
var mpegVersionValues = {
  0: "MPEG-4",
  8: "MPEG-2"
};
var layerValues = {
  0: "valid",
  2: bad,
  4: bad,
  6: bad
};
var protectionValues2 = {
  0: sixteenBitCRC,
  1: none
};
var profileValues = {
  0: "AAC Main",
  64: "AAC LC (Low Complexity)",
  128: "AAC SSR (Scalable Sample Rate)",
  192: "AAC LTP (Long Term Prediction)"
};
var sampleRates = {
  0: rate96000,
  4: rate88200,
  8: rate64000,
  12: rate48000,
  16: rate44100,
  20: rate32000,
  24: rate24000,
  28: rate22050,
  32: rate16000,
  36: rate12000,
  40: rate11025,
  44: rate8000,
  48: rate7350,
  52: reserved,
  56: reserved,
  60: "frequency is written explicitly"
};
var channelModeValues = {
  0: { [channels]: 0, [description]: "Defined in AOT Specific Config" },
  /*
  'monophonic (mono)'
  'stereo (left, right)'
  'linear surround (front center, front left, front right)'
  'quadraphonic (front center, front left, front right, rear center)'
  '5.0 surround (front center, front left, front right, rear left, rear right)'
  '5.1 surround (front center, front left, front right, rear left, rear right, LFE)'
  '7.1 surround (front center, front left, front right, side left, side right, rear left, rear right, LFE)'
  */
  64: { [channels]: 1, [description]: monophonic },
  128: { [channels]: 2, [description]: getChannelMapping(2, channelMappings[0][0]) },
  192: { [channels]: 3, [description]: getChannelMapping(3, channelMappings[1][3]) },
  256: { [channels]: 4, [description]: getChannelMapping(4, channelMappings[1][3], channelMappings[3][4]) },
  320: { [channels]: 5, [description]: getChannelMapping(5, channelMappings[1][3], channelMappings[3][0]) },
  384: { [channels]: 6, [description]: getChannelMapping(6, channelMappings[1][3], channelMappings[3][0], lfe) },
  448: { [channels]: 8, [description]: getChannelMapping(8, channelMappings[1][3], channelMappings[2][0], channelMappings[3][0], lfe) }
};
var AACHeader = class _AACHeader extends CodecHeader {
  static *[getHeader](codecParser, headerCache, readOffset) {
    const header2 = {};
    const data3 = yield* codecParser[readRawData](7, readOffset);
    const key = bytesToString([
      data3[0],
      data3[1],
      data3[2],
      data3[3] & 252 | data3[6] & 3
      // frame length, buffer fullness varies so don't cache it
    ]);
    const cachedHeader = headerCache[getHeader](key);
    if (!cachedHeader) {
      if (data3[0] !== 255 || data3[1] < 240) return null;
      header2[mpegVersion] = mpegVersionValues[data3[1] & 8];
      header2[layer] = layerValues[data3[1] & 6];
      if (header2[layer] === bad) return null;
      const protectionBit = data3[1] & 1;
      header2[protection] = protectionValues2[protectionBit];
      header2[length] = protectionBit ? 7 : 9;
      header2[profileBits] = data3[2] & 192;
      header2[sampleRateBits] = data3[2] & 60;
      const privateBit = data3[2] & 2;
      header2[profile] = profileValues[header2[profileBits]];
      header2[sampleRate] = sampleRates[header2[sampleRateBits]];
      if (header2[sampleRate] === reserved) return null;
      header2[isPrivate] = !!privateBit;
      header2[channelModeBits] = (data3[2] << 8 | data3[3]) & 448;
      header2[channelMode] = channelModeValues[header2[channelModeBits]][description];
      header2[channels] = channelModeValues[header2[channelModeBits]][channels];
      header2[isOriginal] = !!(data3[3] & 32);
      header2[isHome] = !!(data3[3] & 8);
      header2[copyrightId] = !!(data3[3] & 8);
      header2[copyrightIdStart] = !!(data3[3] & 4);
      header2[bitDepth] = 16;
      header2[samples] = 1024;
      header2[numberAACFrames] = data3[6] & 3;
      {
        const {
          length: length2,
          channelModeBits: channelModeBits2,
          profileBits: profileBits2,
          sampleRateBits: sampleRateBits2,
          frameLength: frameLength2,
          samples: samples2,
          numberAACFrames: numberAACFrames2,
          ...codecUpdateFields
        } = header2;
        headerCache[setHeader](key, header2, codecUpdateFields);
      }
    } else {
      Object.assign(header2, cachedHeader);
    }
    header2[frameLength] = (data3[3] << 11 | data3[4] << 3 | data3[5] >> 5) & 8191;
    if (!header2[frameLength]) return null;
    const bufferFullnessBits = (data3[5] << 6 | data3[6] >> 2) & 2047;
    header2[bufferFullness] = bufferFullnessBits === 2047 ? "VBR" : bufferFullnessBits;
    return new _AACHeader(header2);
  }
  /**
   * @private
   * Call AACHeader.getHeader(Array<Uint8>) to get instance
   */
  constructor(header2) {
    super(header2);
    this[copyrightId] = header2[copyrightId];
    this[copyrightIdStart] = header2[copyrightIdStart];
    this[bufferFullness] = header2[bufferFullness];
    this[isHome] = header2[isHome];
    this[isOriginal] = header2[isOriginal];
    this[isPrivate] = header2[isPrivate];
    this[layer] = header2[layer];
    this[length] = header2[length];
    this[mpegVersion] = header2[mpegVersion];
    this[numberAACFrames] = header2[numberAACFrames];
    this[profile] = header2[profile];
    this[protection] = header2[protection];
  }
  get audioSpecificConfig() {
    const header2 = headerStore.get(this);
    const audioSpecificConfig = header2[profileBits] + 64 << 5 | header2[sampleRateBits] << 5 | header2[channelModeBits] >> 3;
    const bytes = new uint8Array(2);
    new dataView(bytes[buffer]).setUint16(0, audioSpecificConfig, false);
    return bytes;
  }
};

// node_modules/codec-parser/src/codecs/aac/AACFrame.js
var AACFrame = class _AACFrame extends CodecFrame {
  static *[getFrame](codecParser, headerCache, readOffset) {
    return yield* super[getFrame](
      AACHeader,
      _AACFrame,
      codecParser,
      headerCache,
      readOffset
    );
  }
  constructor(header2, frame2, samples2) {
    super(header2, frame2, samples2);
  }
};

// node_modules/codec-parser/src/codecs/aac/AACParser.js
var AACParser = class extends Parser {
  constructor(codecParser, headerCache, onCodec) {
    super(codecParser, headerCache);
    this.Frame = AACFrame;
    this.Header = AACHeader;
    onCodec(this[codec]);
  }
  get [codec]() {
    return "aac";
  }
  *[parseFrame]() {
    return yield* this[fixedLengthFrameSync]();
  }
};

// node_modules/codec-parser/src/codecs/flac/FLACFrame.js
var FLACFrame = class _FLACFrame extends CodecFrame {
  static _getFrameFooterCrc16(data3) {
    return (data3[data3[length] - 2] << 8) + data3[data3[length] - 1];
  }
  // check frame footer crc
  // https://xiph.org/flac/format.html#frame_footer
  static [checkFrameFooterCrc16](data3) {
    const expectedCrc16 = _FLACFrame._getFrameFooterCrc16(data3);
    const actualCrc16 = flacCrc16(data3[subarray](0, -2));
    return expectedCrc16 === actualCrc16;
  }
  constructor(data3, header2, streamInfoValue) {
    header2[streamInfo] = streamInfoValue;
    header2[crc16] = _FLACFrame._getFrameFooterCrc16(data3);
    super(header2, data3, headerStore.get(header2)[samples]);
  }
};

// node_modules/codec-parser/src/codecs/flac/FLACHeader.js
var getFromStreamInfo = "get from STREAMINFO metadata block";
var blockingStrategyValues = {
  0: "Fixed",
  1: "Variable"
};
var blockSizeValues = {
  0: reserved,
  16: 192
  // 0b00100000: 576,
  // 0b00110000: 1152,
  // 0b01000000: 2304,
  // 0b01010000: 4608,
  // 0b01100000: "8-bit (blocksize-1) from end of header",
  // 0b01110000: "16-bit (blocksize-1) from end of header",
  // 0b10000000: 256,
  // 0b10010000: 512,
  // 0b10100000: 1024,
  // 0b10110000: 2048,
  // 0b11000000: 4096,
  // 0b11010000: 8192,
  // 0b11100000: 16384,
  // 0b11110000: 32768,
};
for (let i = 2; i < 16; i++)
  blockSizeValues[i << 4] = i < 6 ? 576 * 2 ** (i - 2) : 2 ** i;
var sampleRateValues = {
  0: getFromStreamInfo,
  1: rate88200,
  2: rate176400,
  3: rate192000,
  4: rate8000,
  5: rate16000,
  6: rate22050,
  7: rate24000,
  8: rate32000,
  9: rate44100,
  10: rate48000,
  11: rate96000,
  // 0b00001100: "8-bit sample rate (in kHz) from end of header",
  // 0b00001101: "16-bit sample rate (in Hz) from end of header",
  // 0b00001110: "16-bit sample rate (in tens of Hz) from end of header",
  15: bad
};
var channelAssignments = {
  /*'
  'monophonic (mono)'
  'stereo (left, right)'
  'linear surround (left, right, center)'
  'quadraphonic (front left, front right, rear left, rear right)'
  '5.0 surround (front left, front right, front center, rear left, rear right)'
  '5.1 surround (front left, front right, front center, LFE, rear left, rear right)'
  '6.1 surround (front left, front right, front center, LFE, rear center, side left, side right)'
  '7.1 surround (front left, front right, front center, LFE, rear left, rear right, side left, side right)'
  */
  0: { [channels]: 1, [description]: monophonic },
  16: { [channels]: 2, [description]: getChannelMapping(2, channelMappings[0][0]) },
  32: { [channels]: 3, [description]: getChannelMapping(3, channelMappings[0][1]) },
  48: { [channels]: 4, [description]: getChannelMapping(4, channelMappings[1][0], channelMappings[3][0]) },
  64: { [channels]: 5, [description]: getChannelMapping(5, channelMappings[1][1], channelMappings[3][0]) },
  80: { [channels]: 6, [description]: getChannelMapping(6, channelMappings[1][1], lfe, channelMappings[3][0]) },
  96: { [channels]: 7, [description]: getChannelMapping(7, channelMappings[1][1], lfe, channelMappings[3][4], channelMappings[2][0]) },
  112: { [channels]: 8, [description]: getChannelMapping(8, channelMappings[1][1], lfe, channelMappings[3][0], channelMappings[2][0]) },
  128: { [channels]: 2, [description]: `${stereo} (left, diff)` },
  144: { [channels]: 2, [description]: `${stereo} (diff, right)` },
  160: { [channels]: 2, [description]: `${stereo} (avg, diff)` },
  176: reserved,
  192: reserved,
  208: reserved,
  224: reserved,
  240: reserved
};
var bitDepthValues = {
  0: getFromStreamInfo,
  2: 8,
  4: 12,
  6: reserved,
  8: 16,
  10: 20,
  12: 24,
  14: reserved
};
var FLACHeader = class _FLACHeader extends CodecHeader {
  // https://datatracker.ietf.org/doc/html/rfc3629#section-3
  //    Char. number range  |        UTF-8 octet sequence
  //    (hexadecimal)    |              (binary)
  // --------------------+---------------------------------------------
  // 0000 0000-0000 007F | 0xxxxxxx
  // 0000 0080-0000 07FF | 110xxxxx 10xxxxxx
  // 0000 0800-0000 FFFF | 1110xxxx 10xxxxxx 10xxxxxx
  // 0001 0000-0010 FFFF | 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
  static _decodeUTF8Int(data3) {
    if (data3[0] > 254) {
      return null;
    }
    if (data3[0] < 128) return { value: data3[0], length: 1 };
    let length2 = 1;
    for (let zeroMask = 64; zeroMask & data3[0]; zeroMask >>= 1) length2++;
    let idx = length2 - 1, value = 0, shift = 0;
    for (; idx > 0; shift += 6, idx--) {
      if ((data3[idx] & 192) !== 128) {
        return null;
      }
      value |= (data3[idx] & 63) << shift;
    }
    value |= (data3[idx] & 127 >> length2) << shift;
    return { value, length: length2 };
  }
  static [getHeaderFromUint8Array](data3, headerCache) {
    const codecParserStub = {
      [readRawData]: function* () {
        return data3;
      }
    };
    return _FLACHeader[getHeader](codecParserStub, headerCache, 0).next().value;
  }
  static *[getHeader](codecParser, headerCache, readOffset) {
    let data3 = yield* codecParser[readRawData](6, readOffset);
    if (data3[0] !== 255 || !(data3[1] === 248 || data3[1] === 249)) {
      return null;
    }
    const header2 = {};
    const key = bytesToString(data3[subarray](0, 4));
    const cachedHeader = headerCache[getHeader](key);
    if (!cachedHeader) {
      header2[blockingStrategyBits] = data3[1] & 1;
      header2[blockingStrategy] = blockingStrategyValues[header2[blockingStrategyBits]];
      header2[blockSizeBits] = data3[2] & 240;
      header2[sampleRateBits] = data3[2] & 15;
      header2[blockSize] = blockSizeValues[header2[blockSizeBits]];
      if (header2[blockSize] === reserved) {
        return null;
      }
      header2[sampleRate] = sampleRateValues[header2[sampleRateBits]];
      if (header2[sampleRate] === bad) {
        return null;
      }
      if (data3[3] & 1) {
        return null;
      }
      const channelAssignment = channelAssignments[data3[3] & 240];
      if (channelAssignment === reserved) {
        return null;
      }
      header2[channels] = channelAssignment[channels];
      header2[channelMode] = channelAssignment[description];
      header2[bitDepth] = bitDepthValues[data3[3] & 14];
      if (header2[bitDepth] === reserved) {
        return null;
      }
    } else {
      Object.assign(header2, cachedHeader);
    }
    header2[length] = 5;
    data3 = yield* codecParser[readRawData](header2[length] + 8, readOffset);
    const decodedUtf8 = _FLACHeader._decodeUTF8Int(data3[subarray](4));
    if (!decodedUtf8) {
      return null;
    }
    if (header2[blockingStrategyBits]) {
      header2[sampleNumber] = decodedUtf8.value;
    } else {
      header2[frameNumber] = decodedUtf8.value;
    }
    header2[length] += decodedUtf8[length];
    if (header2[blockSizeBits] === 96) {
      if (data3[length] < header2[length])
        data3 = yield* codecParser[readRawData](header2[length], readOffset);
      header2[blockSize] = data3[header2[length] - 1] + 1;
      header2[length] += 1;
    } else if (header2[blockSizeBits] === 112) {
      if (data3[length] < header2[length])
        data3 = yield* codecParser[readRawData](header2[length], readOffset);
      header2[blockSize] = (data3[header2[length] - 1] << 8) + data3[header2[length]] + 1;
      header2[length] += 2;
    }
    header2[samples] = header2[blockSize];
    if (header2[sampleRateBits] === 12) {
      if (data3[length] < header2[length])
        data3 = yield* codecParser[readRawData](header2[length], readOffset);
      header2[sampleRate] = data3[header2[length] - 1] * 1e3;
      header2[length] += 1;
    } else if (header2[sampleRateBits] === 13) {
      if (data3[length] < header2[length])
        data3 = yield* codecParser[readRawData](header2[length], readOffset);
      header2[sampleRate] = (data3[header2[length] - 1] << 8) + data3[header2[length]];
      header2[length] += 2;
    } else if (header2[sampleRateBits] === 14) {
      if (data3[length] < header2[length])
        data3 = yield* codecParser[readRawData](header2[length], readOffset);
      header2[sampleRate] = ((data3[header2[length] - 1] << 8) + data3[header2[length]]) * 10;
      header2[length] += 2;
    }
    if (data3[length] < header2[length])
      data3 = yield* codecParser[readRawData](header2[length], readOffset);
    header2[crc] = data3[header2[length] - 1];
    if (header2[crc] !== crc8(data3[subarray](0, header2[length] - 1))) {
      return null;
    }
    {
      if (!cachedHeader) {
        const {
          blockingStrategyBits: blockingStrategyBits2,
          frameNumber: frameNumber2,
          sampleNumber: sampleNumber2,
          samples: samples2,
          sampleRateBits: sampleRateBits2,
          blockSizeBits: blockSizeBits2,
          crc: crc2,
          length: length2,
          ...codecUpdateFields
        } = header2;
        headerCache[setHeader](key, header2, codecUpdateFields);
      }
    }
    return new _FLACHeader(header2);
  }
  /**
   * @private
   * Call FLACHeader.getHeader(Array<Uint8>) to get instance
   */
  constructor(header2) {
    super(header2);
    this[crc16] = null;
    this[blockingStrategy] = header2[blockingStrategy];
    this[blockSize] = header2[blockSize];
    this[frameNumber] = header2[frameNumber];
    this[sampleNumber] = header2[sampleNumber];
    this[streamInfo] = null;
  }
};

// node_modules/codec-parser/src/codecs/flac/FLACParser.js
var MIN_FLAC_FRAME_SIZE = 2;
var MAX_FLAC_FRAME_SIZE = 512 * 1024;
var FLACParser = class extends Parser {
  constructor(codecParser, headerCache, onCodec) {
    super(codecParser, headerCache);
    this.Frame = FLACFrame;
    this.Header = FLACHeader;
    onCodec(this[codec]);
  }
  get [codec]() {
    return "flac";
  }
  *_getNextFrameSyncOffset(offset) {
    const data3 = yield* this._codecParser[readRawData](2, 0);
    const dataLength = data3[length] - 2;
    while (offset < dataLength) {
      const firstByte = data3[offset];
      if (firstByte === 255) {
        const secondByte = data3[offset + 1];
        if (secondByte === 248 || secondByte === 249) break;
        if (secondByte !== 255) offset++;
      }
      offset++;
    }
    return offset;
  }
  *[parseFrame]() {
    do {
      const header2 = yield* FLACHeader[getHeader](
        this._codecParser,
        this._headerCache,
        0
      );
      if (header2) {
        let nextHeaderOffset = headerStore.get(header2)[length] + MIN_FLAC_FRAME_SIZE;
        while (nextHeaderOffset <= MAX_FLAC_FRAME_SIZE) {
          if (this._codecParser._flushing || (yield* FLACHeader[getHeader](
            this._codecParser,
            this._headerCache,
            nextHeaderOffset
          ))) {
            let frameData = yield* this._codecParser[readRawData](nextHeaderOffset);
            if (!this._codecParser._flushing)
              frameData = frameData[subarray](0, nextHeaderOffset);
            if (FLACFrame[checkFrameFooterCrc16](frameData)) {
              const frame2 = new FLACFrame(frameData, header2);
              this._headerCache[enable]();
              this._codecParser[incrementRawData](nextHeaderOffset);
              this._codecParser[mapFrameStats](frame2);
              return frame2;
            }
          }
          nextHeaderOffset = yield* this._getNextFrameSyncOffset(
            nextHeaderOffset + 1
          );
        }
        this._codecParser[logWarning](
          `Unable to sync FLAC frame after searching ${nextHeaderOffset} bytes.`
        );
        this._codecParser[incrementRawData](nextHeaderOffset);
      } else {
        this._codecParser[incrementRawData](
          yield* this._getNextFrameSyncOffset(1)
        );
      }
    } while (true);
  }
  [parseOggPage](oggPage) {
    if (oggPage[pageSequenceNumber] === 0) {
      this._headerCache[enable]();
      this._streamInfo = oggPage[data][subarray](13);
    } else if (oggPage[pageSequenceNumber] === 1) {
    } else {
      oggPage[codecFrames] = frameStore.get(oggPage)[segments].map((segment) => {
        const header2 = FLACHeader[getHeaderFromUint8Array](
          segment,
          this._headerCache
        );
        if (header2) {
          return new FLACFrame(segment, header2, this._streamInfo);
        } else {
          this._codecParser[logWarning](
            "Failed to parse Ogg FLAC frame",
            "Skipping invalid FLAC frame"
          );
        }
      }).filter((frame2) => !!frame2);
    }
    return oggPage;
  }
};

// node_modules/codec-parser/src/containers/ogg/OggPageHeader.js
var OggPageHeader = class _OggPageHeader {
  static *[getHeader](codecParser, headerCache, readOffset) {
    const header2 = {};
    let data3 = yield* codecParser[readRawData](28, readOffset);
    if (data3[0] !== 79 || // O
    data3[1] !== 103 || // g
    data3[2] !== 103 || // g
    data3[3] !== 83) {
      return null;
    }
    header2[streamStructureVersion] = data3[4];
    const zeros = data3[5] & 248;
    if (zeros) return null;
    header2[isLastPage] = !!(data3[5] & 4);
    header2[isFirstPage] = !!(data3[5] & 2);
    header2[isContinuedPacket] = !!(data3[5] & 1);
    const view = new dataView(uint8Array.from(data3[subarray](0, 28))[buffer]);
    header2[absoluteGranulePosition] = readInt64le(view, 6);
    header2[streamSerialNumber] = view.getInt32(14, true);
    header2[pageSequenceNumber] = view.getInt32(18, true);
    header2[pageChecksum] = view.getInt32(22, true);
    const pageSegmentTableLength = data3[26];
    header2[length] = pageSegmentTableLength + 27;
    data3 = yield* codecParser[readRawData](header2[length], readOffset);
    header2[frameLength] = 0;
    header2[pageSegmentTable] = [];
    header2[pageSegmentBytes] = uint8Array.from(
      data3[subarray](27, header2[length])
    );
    for (let i = 0, segmentLength = 0; i < pageSegmentTableLength; i++) {
      const segmentByte = header2[pageSegmentBytes][i];
      header2[frameLength] += segmentByte;
      segmentLength += segmentByte;
      if (segmentByte !== 255 || i === pageSegmentTableLength - 1) {
        header2[pageSegmentTable].push(segmentLength);
        segmentLength = 0;
      }
    }
    return new _OggPageHeader(header2);
  }
  /**
   * @private
   * Call OggPageHeader.getHeader(Array<Uint8>) to get instance
   */
  constructor(header2) {
    headerStore.set(this, header2);
    this[absoluteGranulePosition] = header2[absoluteGranulePosition];
    this[isContinuedPacket] = header2[isContinuedPacket];
    this[isFirstPage] = header2[isFirstPage];
    this[isLastPage] = header2[isLastPage];
    this[pageSegmentTable] = header2[pageSegmentTable];
    this[pageSequenceNumber] = header2[pageSequenceNumber];
    this[pageChecksum] = header2[pageChecksum];
    this[streamSerialNumber] = header2[streamSerialNumber];
  }
};

// node_modules/codec-parser/src/containers/ogg/OggPage.js
var OggPage = class _OggPage extends Frame {
  static *[getFrame](codecParser, headerCache, readOffset) {
    const header2 = yield* OggPageHeader[getHeader](
      codecParser,
      headerCache,
      readOffset
    );
    if (header2) {
      const frameLengthValue = headerStore.get(header2)[frameLength];
      const headerLength = headerStore.get(header2)[length];
      const totalLength = headerLength + frameLengthValue;
      const rawDataValue = (yield* codecParser[readRawData](totalLength, 0))[subarray](0, totalLength);
      const frame2 = rawDataValue[subarray](headerLength, totalLength);
      return new _OggPage(header2, frame2, rawDataValue);
    } else {
      return null;
    }
  }
  constructor(header2, frame2, rawDataValue) {
    super(header2, frame2);
    frameStore.get(this)[length] = rawDataValue[length];
    this[codecFrames] = [];
    this[rawData] = rawDataValue;
    this[absoluteGranulePosition] = header2[absoluteGranulePosition];
    this[crc32] = header2[pageChecksum];
    this[duration] = 0;
    this[isContinuedPacket] = header2[isContinuedPacket];
    this[isFirstPage] = header2[isFirstPage];
    this[isLastPage] = header2[isLastPage];
    this[pageSequenceNumber] = header2[pageSequenceNumber];
    this[samples] = 0;
    this[streamSerialNumber] = header2[streamSerialNumber];
  }
};

// node_modules/codec-parser/src/codecs/opus/OpusFrame.js
var OpusFrame = class extends CodecFrame {
  constructor(data3, header2, samples2) {
    super(header2, data3, samples2);
  }
};

// node_modules/codec-parser/src/codecs/opus/OpusHeader.js
var channelMappingFamilies = {
  0: vorbisOpusChannelMapping.slice(0, 2),
  /*
  0: "monophonic (mono)"
  1: "stereo (left, right)"
  */
  1: vorbisOpusChannelMapping
  /*
  0: "monophonic (mono)"
  1: "stereo (left, right)"
  2: "linear surround (left, center, right)"
  3: "quadraphonic (front left, front right, rear left, rear right)"
  4: "5.0 surround (front left, front center, front right, rear left, rear right)"
  5: "5.1 surround (front left, front center, front right, rear left, rear right, LFE)"
  6: "6.1 surround (front left, front center, front right, side left, side right, rear center, LFE)"
  7: "7.1 surround (front left, front center, front right, side left, side right, rear left, rear right, LFE)"
  */
  // additional channel mappings are user defined
};
var silkOnly = "SILK-only";
var celtOnly = "CELT-only";
var hybrid = "Hybrid";
var narrowBand = "narrowband";
var mediumBand = "medium-band";
var wideBand = "wideband";
var superWideBand = "super-wideband";
var fullBand = "fullband";
var configTable = {
  0: { [mode]: silkOnly, [bandwidth]: narrowBand, [frameSize]: 10 },
  8: { [mode]: silkOnly, [bandwidth]: narrowBand, [frameSize]: 20 },
  16: { [mode]: silkOnly, [bandwidth]: narrowBand, [frameSize]: 40 },
  24: { [mode]: silkOnly, [bandwidth]: narrowBand, [frameSize]: 60 },
  32: { [mode]: silkOnly, [bandwidth]: mediumBand, [frameSize]: 10 },
  40: { [mode]: silkOnly, [bandwidth]: mediumBand, [frameSize]: 20 },
  48: { [mode]: silkOnly, [bandwidth]: mediumBand, [frameSize]: 40 },
  56: { [mode]: silkOnly, [bandwidth]: mediumBand, [frameSize]: 60 },
  64: { [mode]: silkOnly, [bandwidth]: wideBand, [frameSize]: 10 },
  72: { [mode]: silkOnly, [bandwidth]: wideBand, [frameSize]: 20 },
  80: { [mode]: silkOnly, [bandwidth]: wideBand, [frameSize]: 40 },
  88: { [mode]: silkOnly, [bandwidth]: wideBand, [frameSize]: 60 },
  96: { [mode]: hybrid, [bandwidth]: superWideBand, [frameSize]: 10 },
  104: { [mode]: hybrid, [bandwidth]: superWideBand, [frameSize]: 20 },
  112: { [mode]: hybrid, [bandwidth]: fullBand, [frameSize]: 10 },
  120: { [mode]: hybrid, [bandwidth]: fullBand, [frameSize]: 20 },
  128: { [mode]: celtOnly, [bandwidth]: narrowBand, [frameSize]: 2.5 },
  136: { [mode]: celtOnly, [bandwidth]: narrowBand, [frameSize]: 5 },
  144: { [mode]: celtOnly, [bandwidth]: narrowBand, [frameSize]: 10 },
  152: { [mode]: celtOnly, [bandwidth]: narrowBand, [frameSize]: 20 },
  160: { [mode]: celtOnly, [bandwidth]: wideBand, [frameSize]: 2.5 },
  168: { [mode]: celtOnly, [bandwidth]: wideBand, [frameSize]: 5 },
  176: { [mode]: celtOnly, [bandwidth]: wideBand, [frameSize]: 10 },
  184: { [mode]: celtOnly, [bandwidth]: wideBand, [frameSize]: 20 },
  192: { [mode]: celtOnly, [bandwidth]: superWideBand, [frameSize]: 2.5 },
  200: { [mode]: celtOnly, [bandwidth]: superWideBand, [frameSize]: 5 },
  208: { [mode]: celtOnly, [bandwidth]: superWideBand, [frameSize]: 10 },
  216: { [mode]: celtOnly, [bandwidth]: superWideBand, [frameSize]: 20 },
  224: { [mode]: celtOnly, [bandwidth]: fullBand, [frameSize]: 2.5 },
  232: { [mode]: celtOnly, [bandwidth]: fullBand, [frameSize]: 5 },
  240: { [mode]: celtOnly, [bandwidth]: fullBand, [frameSize]: 10 },
  248: { [mode]: celtOnly, [bandwidth]: fullBand, [frameSize]: 20 }
};
var OpusHeader = class _OpusHeader extends CodecHeader {
  static [getHeaderFromUint8Array](dataValue, packetData, headerCache) {
    const header2 = {};
    header2[channels] = dataValue[9];
    header2[channelMappingFamily] = dataValue[18];
    header2[length] = header2[channelMappingFamily] !== 0 ? 21 + header2[channels] : 19;
    if (dataValue[length] < header2[length])
      throw new Error("Out of data while inside an Ogg Page");
    const packetMode = packetData[0] & 3;
    const packetLength = packetMode === 3 ? 2 : 1;
    const key = bytesToString(dataValue[subarray](0, header2[length])) + bytesToString(packetData[subarray](0, packetLength));
    const cachedHeader = headerCache[getHeader](key);
    if (cachedHeader) return new _OpusHeader(cachedHeader);
    if (key.substr(0, 8) !== "OpusHead") {
      return null;
    }
    if (dataValue[8] !== 1) return null;
    header2[data] = uint8Array.from(dataValue[subarray](0, header2[length]));
    const view = new dataView(header2[data][buffer]);
    header2[bitDepth] = 16;
    header2[preSkip] = view.getUint16(10, true);
    header2[inputSampleRate] = view.getUint32(12, true);
    header2[sampleRate] = rate48000;
    header2[outputGain] = view.getInt16(16, true);
    if (header2[channelMappingFamily] in channelMappingFamilies) {
      header2[channelMode] = channelMappingFamilies[header2[channelMappingFamily]][header2[channels] - 1];
      if (!header2[channelMode]) return null;
    }
    if (header2[channelMappingFamily] !== 0) {
      header2[streamCount] = dataValue[19];
      header2[coupledStreamCount] = dataValue[20];
      header2[channelMappingTable] = [
        ...dataValue[subarray](21, header2[channels] + 21)
      ];
    }
    const packetConfig = configTable[248 & packetData[0]];
    header2[mode] = packetConfig[mode];
    header2[bandwidth] = packetConfig[bandwidth];
    header2[frameSize] = packetConfig[frameSize];
    switch (packetMode) {
      case 0:
        header2[frameCount] = 1;
        break;
      case 1:
      // 1: 2 frames in the packet, each with equal compressed size
      case 2:
        header2[frameCount] = 2;
        break;
      case 3:
        header2[isVbr] = !!(128 & packetData[1]);
        header2[hasOpusPadding] = !!(64 & packetData[1]);
        header2[frameCount] = 63 & packetData[1];
        break;
      default:
        return null;
    }
    {
      const {
        length: length2,
        data: headerData,
        channelMappingFamily: channelMappingFamily2,
        ...codecUpdateFields
      } = header2;
      headerCache[setHeader](key, header2, codecUpdateFields);
    }
    return new _OpusHeader(header2);
  }
  /**
   * @private
   * Call OpusHeader.getHeader(Array<Uint8>) to get instance
   */
  constructor(header2) {
    super(header2);
    this[data] = header2[data];
    this[bandwidth] = header2[bandwidth];
    this[channelMappingFamily] = header2[channelMappingFamily];
    this[channelMappingTable] = header2[channelMappingTable];
    this[coupledStreamCount] = header2[coupledStreamCount];
    this[frameCount] = header2[frameCount];
    this[frameSize] = header2[frameSize];
    this[hasOpusPadding] = header2[hasOpusPadding];
    this[inputSampleRate] = header2[inputSampleRate];
    this[isVbr] = header2[isVbr];
    this[mode] = header2[mode];
    this[outputGain] = header2[outputGain];
    this[preSkip] = header2[preSkip];
    this[streamCount] = header2[streamCount];
  }
};

// node_modules/codec-parser/src/codecs/opus/OpusParser.js
var OpusParser = class extends Parser {
  constructor(codecParser, headerCache, onCodec) {
    super(codecParser, headerCache);
    this.Frame = OpusFrame;
    this.Header = OpusHeader;
    onCodec(this[codec]);
    this._identificationHeader = null;
    this._preSkipRemaining = null;
  }
  get [codec]() {
    return "opus";
  }
  /**
   * @todo implement continued page support
   */
  [parseOggPage](oggPage) {
    if (oggPage[pageSequenceNumber] === 0) {
      this._headerCache[enable]();
      this._identificationHeader = oggPage[data];
    } else if (oggPage[pageSequenceNumber] === 1) {
    } else {
      oggPage[codecFrames] = frameStore.get(oggPage)[segments].map((segment) => {
        const header2 = OpusHeader[getHeaderFromUint8Array](
          this._identificationHeader,
          segment,
          this._headerCache
        );
        if (header2) {
          if (this._preSkipRemaining === null)
            this._preSkipRemaining = header2[preSkip];
          let samples2 = header2[frameSize] * header2[frameCount] / 1e3 * header2[sampleRate];
          if (this._preSkipRemaining > 0) {
            this._preSkipRemaining -= samples2;
            samples2 = this._preSkipRemaining < 0 ? -this._preSkipRemaining : 0;
          }
          return new OpusFrame(segment, header2, samples2);
        }
        this._codecParser[logError2](
          "Failed to parse Ogg Opus Header",
          "Not a valid Ogg Opus file"
        );
      });
    }
    return oggPage;
  }
};

// node_modules/codec-parser/src/codecs/vorbis/VorbisFrame.js
var VorbisFrame = class extends CodecFrame {
  constructor(data3, header2, samples2) {
    super(header2, data3, samples2);
  }
};

// node_modules/codec-parser/src/codecs/vorbis/VorbisHeader.js
var blockSizes = {
  // 0b0110: 64,
  // 0b0111: 128,
  // 0b1000: 256,
  // 0b1001: 512,
  // 0b1010: 1024,
  // 0b1011: 2048,
  // 0b1100: 4096,
  // 0b1101: 8192
};
for (let i = 0; i < 8; i++) blockSizes[i + 6] = 2 ** (6 + i);
var VorbisHeader = class _VorbisHeader extends CodecHeader {
  static [getHeaderFromUint8Array](dataValue, headerCache, vorbisCommentsData, vorbisSetupData) {
    if (dataValue[length] < 30)
      throw new Error("Out of data while inside an Ogg Page");
    const key = bytesToString(dataValue[subarray](0, 30));
    const cachedHeader = headerCache[getHeader](key);
    if (cachedHeader) return new _VorbisHeader(cachedHeader);
    const header2 = { [length]: 30 };
    if (key.substr(0, 7) !== "vorbis") {
      return null;
    }
    header2[data] = uint8Array.from(dataValue[subarray](0, 30));
    const view = new dataView(header2[data][buffer]);
    header2[version] = view.getUint32(7, true);
    if (header2[version] !== 0) return null;
    header2[channels] = dataValue[11];
    header2[channelMode] = vorbisOpusChannelMapping[header2[channels] - 1] || "application defined";
    header2[sampleRate] = view.getUint32(12, true);
    header2[bitrateMaximum] = view.getInt32(16, true);
    header2[bitrateNominal] = view.getInt32(20, true);
    header2[bitrateMinimum] = view.getInt32(24, true);
    header2[blocksize1] = blockSizes[(dataValue[28] & 240) >> 4];
    header2[blocksize0] = blockSizes[dataValue[28] & 15];
    if (header2[blocksize0] > header2[blocksize1]) return null;
    if (dataValue[29] !== 1) return null;
    header2[bitDepth] = 32;
    header2[vorbisSetup] = vorbisSetupData;
    header2[vorbisComments] = vorbisCommentsData;
    {
      const {
        length: length2,
        data: data3,
        version: version2,
        vorbisSetup: vorbisSetup2,
        vorbisComments: vorbisComments2,
        ...codecUpdateFields
      } = header2;
      headerCache[setHeader](key, header2, codecUpdateFields);
    }
    return new _VorbisHeader(header2);
  }
  /**
   * @private
   * Call VorbisHeader.getHeader(Array<Uint8>) to get instance
   */
  constructor(header2) {
    super(header2);
    this[bitrateMaximum] = header2[bitrateMaximum];
    this[bitrateMinimum] = header2[bitrateMinimum];
    this[bitrateNominal] = header2[bitrateNominal];
    this[blocksize0] = header2[blocksize0];
    this[blocksize1] = header2[blocksize1];
    this[data] = header2[data];
    this[vorbisComments] = header2[vorbisComments];
    this[vorbisSetup] = header2[vorbisSetup];
  }
};

// node_modules/codec-parser/src/codecs/vorbis/VorbisParser.js
var VorbisParser = class extends Parser {
  constructor(codecParser, headerCache, onCodec) {
    super(codecParser, headerCache);
    this.Frame = VorbisFrame;
    onCodec(this[codec]);
    this._identificationHeader = null;
    this._setupComplete = false;
    this._prevBlockSize = null;
  }
  get [codec]() {
    return vorbis;
  }
  [parseOggPage](oggPage) {
    oggPage[codecFrames] = [];
    for (const oggPageSegment of frameStore.get(oggPage)[segments]) {
      if (oggPageSegment[0] === 1) {
        this._headerCache[enable]();
        this._identificationHeader = oggPage[data];
        this._setupComplete = false;
      } else if (oggPageSegment[0] === 3) {
        this._vorbisComments = oggPageSegment;
      } else if (oggPageSegment[0] === 5) {
        this._vorbisSetup = oggPageSegment;
        this._mode = this._parseSetupHeader(oggPageSegment);
        this._setupComplete = true;
      } else if (this._setupComplete) {
        const header2 = VorbisHeader[getHeaderFromUint8Array](
          this._identificationHeader,
          this._headerCache,
          this._vorbisComments,
          this._vorbisSetup
        );
        if (header2) {
          oggPage[codecFrames].push(
            new VorbisFrame(
              oggPageSegment,
              header2,
              this._getSamples(oggPageSegment, header2)
            )
          );
        } else {
          this._codecParser[logError](
            "Failed to parse Ogg Vorbis Header",
            "Not a valid Ogg Vorbis file"
          );
        }
      }
    }
    return oggPage;
  }
  _getSamples(segment, header2) {
    const blockFlag = this._mode.blockFlags[segment[0] >> 1 & this._mode.mask];
    const currentBlockSize = blockFlag ? header2[blocksize1] : header2[blocksize0];
    const samplesValue = this._prevBlockSize === null ? 0 : (this._prevBlockSize + currentBlockSize) / 4;
    this._prevBlockSize = currentBlockSize;
    return samplesValue;
  }
  // https://gitlab.xiph.org/xiph/liboggz/-/blob/master/src/liboggz/oggz_auto.c#L911
  // https://github.com/FFmpeg/FFmpeg/blob/master/libavcodec/vorbis_parser.c
  /*
   * This is the format of the mode data at the end of the packet for all
   * Vorbis Version 1 :
   *
   * [ 6:number_of_modes ]
   * [ 1:size | 16:window_type(0) | 16:transform_type(0) | 8:mapping ]
   * [ 1:size | 16:window_type(0) | 16:transform_type(0) | 8:mapping ]
   * [ 1:size | 16:window_type(0) | 16:transform_type(0) | 8:mapping ]
   * [ 1:framing(1) ]
   *
   * e.g.:
   *
   * MsB         LsB
   *              <-
   * 0 0 0 0 0 1 0 0
   * 0 0 1 0 0 0 0 0
   * 0 0 1 0 0 0 0 0
   * 0 0 1|0 0 0 0 0
   * 0 0 0 0|0|0 0 0
   * 0 0 0 0 0 0 0 0
   * 0 0 0 0|0 0 0 0
   * 0 0 0 0 0 0 0 0
   * 0 0 0 0|0 0 0 0
   * 0 0 0|1|0 0 0 0 |
   * 0 0 0 0 0 0 0 0 V
   * 0 0 0|0 0 0 0 0
   * 0 0 0 0 0 0 0 0
   * 0 0|1 0 0 0 0 0
   *
   * The simplest way to approach this is to start at the end
   * and read backwards to determine the mode configuration.
   *
   * liboggz and ffmpeg both use this method.
   */
  _parseSetupHeader(setup) {
    const bitReader = new BitReader(setup);
    const mode2 = {
      count: 0,
      blockFlags: []
    };
    while ((bitReader.read(1) & 1) !== 1) {
    }
    let modeBits;
    while (mode2.count < 64 && bitReader.position > 0) {
      reverse(bitReader.read(8));
      let currentByte = 0;
      while (bitReader.read(8) === 0 && currentByte++ < 3) {
      }
      if (currentByte === 4) {
        modeBits = bitReader.read(7);
        mode2.blockFlags.unshift(modeBits & 1);
        bitReader.position += 6;
        mode2.count++;
      } else {
        if (((reverse(modeBits) & 126) >> 1) + 1 !== mode2.count) {
          this._codecParser[logWarning](
            "vorbis derived mode count did not match actual mode count"
          );
        }
        break;
      }
    }
    mode2.mask = (1 << Math.log2(mode2.count)) - 1;
    return mode2;
  }
};

// node_modules/codec-parser/src/containers/ogg/OggParser.js
var OggStream = class {
  constructor(codecParser, headerCache, onCodec) {
    this._codecParser = codecParser;
    this._headerCache = headerCache;
    this._onCodec = onCodec;
    this._continuedPacket = new uint8Array();
    this._codec = null;
    this._isSupported = null;
    this._previousAbsoluteGranulePosition = null;
  }
  get [codec]() {
    return this._codec || "";
  }
  _updateCodec(codec2, Parser2) {
    if (this._codec !== codec2) {
      this._headerCache[reset]();
      this._parser = new Parser2(
        this._codecParser,
        this._headerCache,
        this._onCodec
      );
      this._codec = codec2;
    }
  }
  _checkCodecSupport({ data: data3 }) {
    const idString = bytesToString(data3[subarray](0, 8));
    switch (idString) {
      case "fishead\0":
        return false;
      // ignore ogg skeleton packets
      case "OpusHead":
        this._updateCodec("opus", OpusParser);
        return true;
      case (/^\x7fFLAC/.test(idString) && idString):
        this._updateCodec("flac", FLACParser);
        return true;
      case (/^\x01vorbis/.test(idString) && idString):
        this._updateCodec(vorbis, VorbisParser);
        return true;
      default:
        return false;
    }
  }
  _checkPageSequenceNumber(oggPage) {
    if (oggPage[pageSequenceNumber] !== this._pageSequenceNumber + 1 && this._pageSequenceNumber > 1 && oggPage[pageSequenceNumber] > 1) {
      this._codecParser[logWarning](
        "Unexpected gap in Ogg Page Sequence Number.",
        `Expected: ${this._pageSequenceNumber + 1}, Got: ${oggPage[pageSequenceNumber]}`
      );
    }
    this._pageSequenceNumber = oggPage[pageSequenceNumber];
  }
  _parsePage(oggPage) {
    if (this._isSupported === null) {
      this._pageSequenceNumber = oggPage[pageSequenceNumber];
      this._isSupported = this._checkCodecSupport(oggPage);
    }
    this._checkPageSequenceNumber(oggPage);
    const oggPageStore = frameStore.get(oggPage);
    const headerData = headerStore.get(oggPageStore[header]);
    let offset = 0;
    oggPageStore[segments] = headerData[pageSegmentTable].map(
      (segmentLength) => oggPage[data][subarray](offset, offset += segmentLength)
    );
    if (this._continuedPacket[length]) {
      oggPageStore[segments][0] = concatBuffers(
        this._continuedPacket,
        oggPageStore[segments][0]
      );
      this._continuedPacket = new uint8Array();
    }
    if (headerData[pageSegmentBytes][headerData[pageSegmentBytes][length] - 1] === 255) {
      this._continuedPacket = concatBuffers(
        this._continuedPacket,
        oggPageStore[segments].pop()
      );
    }
    if (this._previousAbsoluteGranulePosition !== null) {
      oggPage[samples] = Number(
        oggPage[absoluteGranulePosition] - this._previousAbsoluteGranulePosition
      );
    }
    this._previousAbsoluteGranulePosition = oggPage[absoluteGranulePosition];
    if (this._isSupported) {
      const frame2 = this._parser[parseOggPage](oggPage);
      this._codecParser[mapFrameStats](frame2);
      return frame2;
    } else {
      return oggPage;
    }
  }
};
var OggParser = class extends Parser {
  constructor(codecParser, headerCache, onCodec) {
    super(codecParser, headerCache);
    this._onCodec = onCodec;
    this.Frame = OggPage;
    this.Header = OggPageHeader;
    this._streams = /* @__PURE__ */ new Map();
    this._currentSerialNumber = null;
  }
  get [codec]() {
    const oggStream = this._streams.get(this._currentSerialNumber);
    return oggStream ? oggStream.codec : "";
  }
  *[parseFrame]() {
    const oggPage = yield* this[fixedLengthFrameSync](true);
    this._currentSerialNumber = oggPage[streamSerialNumber];
    let oggStream = this._streams.get(this._currentSerialNumber);
    if (!oggStream) {
      oggStream = new OggStream(
        this._codecParser,
        this._headerCache,
        this._onCodec
      );
      this._streams.set(this._currentSerialNumber, oggStream);
    }
    if (oggPage[isLastPage]) this._streams.delete(this._currentSerialNumber);
    return oggStream._parsePage(oggPage);
  }
};

// node_modules/codec-parser/src/CodecParser.js
var noOp = () => {
};
var CodecParser = class {
  constructor(mimeType2, {
    onCodec,
    onCodecHeader,
    onCodecUpdate,
    enableLogging = false,
    enableFrameCRC32 = true
  } = {}) {
    this._inputMimeType = mimeType2;
    this._onCodec = onCodec || noOp;
    this._onCodecHeader = onCodecHeader || noOp;
    this._onCodecUpdate = onCodecUpdate;
    this._enableLogging = enableLogging;
    this._crc32 = enableFrameCRC32 ? crc32Function : noOp;
    this[reset]();
  }
  /**
   * @public
   * @returns The detected codec
   */
  get [codec]() {
    return this._parser ? this._parser[codec] : "";
  }
  [reset]() {
    this._headerCache = new HeaderCache(
      this._onCodecHeader,
      this._onCodecUpdate
    );
    this._generator = this._getGenerator();
    this._generator.next();
  }
  /**
   * @public
   * @description Generator function that yields any buffered CodecFrames and resets the CodecParser
   * @returns {Iterable<CodecFrame|OggPage>} Iterator that operates over the codec data.
   * @yields {CodecFrame|OggPage} Parsed codec or ogg page data
   */
  *flush() {
    this._flushing = true;
    for (let i = this._generator.next(); i.value; i = this._generator.next()) {
      yield i.value;
    }
    this._flushing = false;
    this[reset]();
  }
  /**
   * @public
   * @description Generator function takes in a Uint8Array of data and returns a CodecFrame from the data for each iteration
   * @param {Uint8Array} chunk Next chunk of codec data to read
   * @returns {Iterable<CodecFrame|OggPage>} Iterator that operates over the codec data.
   * @yields {CodecFrame|OggPage} Parsed codec or ogg page data
   */
  *parseChunk(chunk) {
    for (let i = this._generator.next(chunk); i.value; i = this._generator.next()) {
      yield i.value;
    }
  }
  /**
   * @public
   * @description Parses an entire file and returns all of the contained frames.
   * @param {Uint8Array} fileData Coded data to read
   * @returns {Array<CodecFrame|OggPage>} CodecFrames
   */
  parseAll(fileData) {
    return [...this.parseChunk(fileData), ...this.flush()];
  }
  /**
   * @private
   */
  *_getGenerator() {
    if (this._inputMimeType.match(/aac/)) {
      this._parser = new AACParser(this, this._headerCache, this._onCodec);
    } else if (this._inputMimeType.match(/mpeg/)) {
      this._parser = new MPEGParser(this, this._headerCache, this._onCodec);
    } else if (this._inputMimeType.match(/flac/)) {
      this._parser = new FLACParser(this, this._headerCache, this._onCodec);
    } else if (this._inputMimeType.match(/ogg/)) {
      this._parser = new OggParser(this, this._headerCache, this._onCodec);
    } else {
      throw new Error(`Unsupported Codec ${mimeType}`);
    }
    this._frameNumber = 0;
    this._currentReadPosition = 0;
    this._totalBytesIn = 0;
    this._totalBytesOut = 0;
    this._totalSamples = 0;
    this._sampleRate = void 0;
    this._rawData = new Uint8Array(0);
    while (true) {
      const frame2 = yield* this._parser[parseFrame]();
      if (frame2) yield frame2;
    }
  }
  /**
   * @protected
   * @param {number} minSize Minimum bytes to have present in buffer
   * @returns {Uint8Array} rawData
   */
  *[readRawData](minSize = 0, readOffset = 0) {
    let rawData2;
    while (this._rawData[length] <= minSize + readOffset) {
      rawData2 = yield;
      if (this._flushing) return this._rawData[subarray](readOffset);
      if (rawData2) {
        this._totalBytesIn += rawData2[length];
        this._rawData = concatBuffers(this._rawData, rawData2);
      }
    }
    return this._rawData[subarray](readOffset);
  }
  /**
   * @protected
   * @param {number} increment Bytes to increment codec data
   */
  [incrementRawData](increment) {
    this._currentReadPosition += increment;
    this._rawData = this._rawData[subarray](increment);
  }
  /**
   * @protected
   */
  [mapCodecFrameStats](frame2) {
    this._sampleRate = frame2[header][sampleRate];
    frame2[header][bitrate] = frame2[duration] > 0 ? Math.round(frame2[data][length] / frame2[duration]) * 8 : 0;
    frame2[frameNumber] = this._frameNumber++;
    frame2[totalBytesOut] = this._totalBytesOut;
    frame2[totalSamples] = this._totalSamples;
    frame2[totalDuration] = this._totalSamples / this._sampleRate * 1e3;
    frame2[crc32] = this._crc32(frame2[data]);
    this._headerCache[checkCodecUpdate](
      frame2[header][bitrate],
      frame2[totalDuration]
    );
    this._totalBytesOut += frame2[data][length];
    this._totalSamples += frame2[samples];
  }
  /**
   * @protected
   */
  [mapFrameStats](frame2) {
    if (frame2[codecFrames]) {
      if (frame2[isLastPage]) {
        let absoluteGranulePositionSamples = frame2[samples];
        frame2[codecFrames].forEach((codecFrame) => {
          const untrimmedCodecSamples = codecFrame[samples];
          if (absoluteGranulePositionSamples < untrimmedCodecSamples) {
            codecFrame[samples] = absoluteGranulePositionSamples > 0 ? absoluteGranulePositionSamples : 0;
            codecFrame[duration] = codecFrame[samples] / codecFrame[header][sampleRate] * 1e3;
          }
          absoluteGranulePositionSamples -= untrimmedCodecSamples;
          this[mapCodecFrameStats](codecFrame);
        });
      } else {
        frame2[samples] = 0;
        frame2[codecFrames].forEach((codecFrame) => {
          frame2[samples] += codecFrame[samples];
          this[mapCodecFrameStats](codecFrame);
        });
      }
      frame2[duration] = frame2[samples] / this._sampleRate * 1e3 || 0;
      frame2[totalSamples] = this._totalSamples;
      frame2[totalDuration] = this._totalSamples / this._sampleRate * 1e3 || 0;
      frame2[totalBytesOut] = this._totalBytesOut;
    } else {
      this[mapCodecFrameStats](frame2);
    }
  }
  /**
   * @private
   */
  _log(logger, messages) {
    if (this._enableLogging) {
      const stats = [
        `${codec}:         ${this[codec]}`,
        `inputMimeType: ${this._inputMimeType}`,
        `readPosition:  ${this._currentReadPosition}`,
        `totalBytesIn:  ${this._totalBytesIn}`,
        `${totalBytesOut}: ${this._totalBytesOut}`
      ];
      const width = Math.max(...stats.map((s) => s[length]));
      messages.push(
        `--stats--${"-".repeat(width - 9)}`,
        ...stats,
        "-".repeat(width)
      );
      logger(
        "codec-parser",
        messages.reduce((acc, message) => acc + "\n  " + message, "")
      );
    }
  }
  /**
   * @protected
   */
  [logWarning](...messages) {
    this._log(console.warn, messages);
  }
  /**
   * @protected
   */
  [logError2](...messages) {
    this._log(console.error, messages);
  }
};

// node_modules/codec-parser/index.js
var codec_parser_default = CodecParser;
var codecFrames2 = codecFrames;
var data2 = data;
var isLastPage2 = isLastPage;
var totalSamples2 = totalSamples;

// node_modules/@wasm-audio-decoders/flac/src/EmscriptenWasm.js
function EmscriptenWASM(WASMAudioDecoderCommon2) {
  var Module = Module;
  var out = (text) => console.log(text);
  var err = (text) => console.error(text);
  function ready() {
  }
  Module = {};
  function abort(what) {
    throw what;
  }
  var HEAP8, HEAP16, HEAP32, HEAPU8, HEAPU16, HEAPU32, HEAPF32, HEAPF64, HEAP64, HEAPU64, wasmMemory;
  function updateMemoryViews() {
    var b = wasmMemory.buffer;
    HEAP8 = new Int8Array(b);
    HEAP16 = new Int16Array(b);
    HEAPU8 = new Uint8Array(b);
    HEAPU16 = new Uint16Array(b);
    HEAP32 = new Int32Array(b);
    HEAPU32 = new Uint32Array(b);
    HEAPF32 = new Float32Array(b);
    HEAPF64 = new Float64Array(b);
    HEAP64 = new BigInt64Array(b);
    HEAPU64 = new BigUint64Array(b);
  }
  var base64Decode = (b64) => {
    var b1, b2, i2 = 0, j = 0, bLength = b64.length;
    var output = new Uint8Array((bLength * 3 >> 2) - (b64[bLength - 2] == "=") - (b64[bLength - 1] == "="));
    for (; i2 < bLength; i2 += 4, j += 3) {
      b1 = base64ReverseLookup[b64.charCodeAt(i2 + 1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i2 + 2)];
      output[j] = base64ReverseLookup[b64.charCodeAt(i2)] << 2 | b1 >> 4;
      output[j + 1] = b1 << 4 | b2 >> 2;
      output[j + 2] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i2 + 3)];
    }
    return output;
  };
  var __abort_js = () => abort("");
  var __emscripten_runtime_keepalive_clear = () => {
  };
  var timers = {};
  var callUserCallback = (func) => func();
  var _emscripten_get_now = () => performance.now();
  var __setitimer_js = (which, timeout_ms) => {
    if (timers[which]) {
      clearTimeout(timers[which].id);
      delete timers[which];
    }
    if (!timeout_ms) return 0;
    var id = setTimeout(() => {
      delete timers[which];
      callUserCallback(() => __emscripten_timeout(which, _emscripten_get_now()));
    }, timeout_ms);
    timers[which] = {
      id,
      timeout_ms
    };
    return 0;
  };
  var _emscripten_resize_heap = (requestedSize) => {
    var oldSize = HEAPU8.length;
    requestedSize >>>= 0;
    return false;
  };
  var _fd_close = (fd) => 52;
  var _fd_read = (fd, iov, iovcnt, pnum) => 52;
  var INT53_MAX = 9007199254740992;
  var INT53_MIN = -9007199254740992;
  var bigintToI53Checked = (num) => num < INT53_MIN || num > INT53_MAX ? NaN : Number(num);
  function _fd_seek(fd, offset, whence, newOffset) {
    offset = bigintToI53Checked(offset);
    return 70;
  }
  var printCharBuffers = [null, [], []];
  var UTF8Decoder = new TextDecoder();
  var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead = NaN) => {
    var endIdx = idx + maxBytesToRead;
    var endPtr = idx;
    while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
    return UTF8Decoder.decode(heapOrArray.buffer ? heapOrArray.subarray(idx, endPtr) : new Uint8Array(heapOrArray.slice(idx, endPtr)));
  };
  var printChar = (stream2, curr) => {
    var buffer2 = printCharBuffers[stream2];
    if (curr === 0 || curr === 10) {
      (stream2 === 1 ? out : err)(UTF8ArrayToString(buffer2));
      buffer2.length = 0;
    } else {
      buffer2.push(curr);
    }
  };
  var _fd_write = (fd, iov, iovcnt, pnum) => {
    var num = 0;
    for (var i2 = 0; i2 < iovcnt; i2++) {
      var ptr = HEAPU32[iov >> 2];
      var len = HEAPU32[iov + 4 >> 2];
      iov += 8;
      for (var j = 0; j < len; j++) {
        printChar(fd, HEAPU8[ptr + j]);
      }
      num += len;
    }
    HEAPU32[pnum >> 2] = num;
    return 0;
  };
  var _proc_exit = (code) => {
    throw `exit(${code})`;
  };
  for (var base64ReverseLookup = new Uint8Array(123), i = 25; i >= 0; --i) {
    base64ReverseLookup[48 + i] = 52 + i;
    base64ReverseLookup[65 + i] = i;
    base64ReverseLookup[97 + i] = 26 + i;
  }
  base64ReverseLookup[43] = 62;
  base64ReverseLookup[47] = 63;
  var wasmImports = {
    /** @export */
    "c": __abort_js,
    /** @export */
    "b": __emscripten_runtime_keepalive_clear,
    /** @export */
    "d": __setitimer_js,
    /** @export */
    "e": _emscripten_resize_heap,
    /** @export */
    "g": _fd_close,
    /** @export */
    "i": _fd_read,
    /** @export */
    "f": _fd_seek,
    /** @export */
    "h": _fd_write,
    /** @export */
    "a": _proc_exit
  };
  function assignWasmExports(wasmExports) {
    _free = wasmExports["l"];
    _create_decoder = wasmExports["m"];
    _malloc = wasmExports["n"];
    _destroy_decoder = wasmExports["o"];
    _decode_frame = wasmExports["p"];
    __emscripten_timeout = wasmExports["r"];
  }
  var _free, _create_decoder, _malloc, _destroy_decoder, _decode_frame, __emscripten_timeout;
  function initRuntime(wasmExports) {
    wasmExports["k"]();
  }
  if (!EmscriptenWASM.wasm) Object.defineProperty(EmscriptenWASM, "wasm", { get: () => String.raw`dynEncode0157f2ad514d¢­gAÈ 7Â-ÊêÓ3ÌàÓwÊzßéE	®ä9TèWÏM¢{»@pîV]µéÓîS%«ÝO÷e}i@ç*"tOÍÉç*ebm'X&·Zõ~#xX'dÏôKd«²Î+º£¦ç1Ö÷L|=M_at|­rÇíÃûh2½ É Ò.8ô×N8ZÓuöÇ#¾#PY®ÙÆ¯B#ß\ÒÚú4ÚT$ôäDLì,4ö¶ÈÖ®XÞ»"l¬NMD4MáòÃÌ¼8Ü*
9 ÍR-qºzIví2Ø0tæ
#»Ì_iÙNfmwW[_;¶ÛnwWÙ~ NôÊþþÎM|ØÍ=}ó²Ì% JÔ¬Ì¥$vúÛäé¼éÈðÓÈbÈj6¹t"(: ú%øÃÞó£ì$åâ2}îé7i+  lî:+n«~|³K«eÉ¯~ÐL Ì6ò­z«#gî¤aF=MÛÖÍ¦f>ÌáGûú"V¨ÇJ¨i£ü%Ø,ÀË p»VÅR=M;,lwé*lêKbïÛÍU¾ßIc9¸'h0>ª µ;®N&ËdæLª¹+c{lîjôQæ²dÞÛð ¼àëµí¢áêâÚpw¡Ð»"+KhO¿£²ÄeC~RÈÙ\e­a4=}Ô49S¬Ó ¥ÎÙ= 4×¦¸oÀ-S!JC©L[­o´¾íßnõ×Ñxd?mih3NÊp©C
õ^I(z	i"Wå(¥æú÷(n¢{fq!î>KÛ9¶?çÃ{
!S2ôÀ)8â9.WaLR &ÕTà8{nBIf.~ï5òæ"zÿón%Ò#Vx¦cÑÍ/=}§9\YVUû¾ÛV,àÐk¯ÑÛV/çì= ÄÖn¼Û­ñÐëü5éïyI>¦ÇÕG0G>æe>(y;üxíuï R08Îà§éoÐ$:ìRÐ»½:UÌÅ=MJY/=}CwÁE·èâ2EÐ=}³AÀôÎ§CÍ/e­Où×X^;¿¦qvé\õr]è6µÙ¥Tý,s°ËÍ5W-SADÑµ8â"9=}õÛ«R= &ÔÁ­HU¹A!6smÝ§ú÷\- 6ið&ñ½9ªT[Â	#I÷f)?F½o¡õ(BÁq¥3¤û´_(gÖ_y¿Ëü²>Ï;»Ð-}üÕf	Û1³SfÁÓ×X pôÈ¬â'<(kÝ=}¦k±Óê,BÖÜ",Hòp´½s\¨VÒÁ5³Èù0eZ'¾²
:OH­4jÄ¥ó}äé­q3.Xå¦]ÿÒ¸¬ö£í öég\¹z&ê4ïçÀp²Éá}IjþÍ³Ú2ë\X¯{ËêV>-üBæ£RÎFxvÅà|mio62fÖÂ95ÕBTwªVêù*a fCO òºx¥¸ÏùfDÒªÕÆ!fÞ¥ØÕµ#)02x)Ú³sß¡ ötY/þëGKÑ©£Ï-uòÝ}(%·EÏ#ÇõZÂàég?¢tjL7ÇfÁ£´+k?%Gúô8#Øà%ÛÎÅ^Ä=M*Edñ½Óµ½É¯zìûÈ0ÐsÐ¶ê(ð¿£ÇH[ú[nQ4>Ý8³PM¦º6×¾Ô¨ÌD´c¨Ì4tÏÏ¥¯Lô-Î+ÎLÔN^>ÆºôÎiY®ü¨örÓ<×Ëò.-°ÝB;":ScöäM¸á}^éofoÞsKÇ4'z-ãzÞª6ðqÄýÕõÚðÂL¤ò (½óv1c*º¼Ð¿û£rÀáíº+{çNqÀ¼ää/Ïr_Ü´ªèA"'ä_&Át±Ísú½ß÷ÆúæÍÂÌ¡HÚÎ]  Õ÷þq? Å? ¦Lú~E? Å? ¦Ñ9åõ_ôKñûá9hÈ÷e éyVDÆä9¥HÃ¢¾ÓìmYHm6I9¯å¨[yÖ»ñâGXëÑ'þÞë.è;0Zª©O=}å*MÞ¶9Ífgqº]SaNº¾qÞ½£Bþ±ãÂ»ÿ~=}ZÕ¿"Þ*B¡Úä2Ã±Á«òG!-ÀôüÍù÷1ã¬Òb¾±±D¿xýtúeòM DuïM@D8uñM0Z=MüM_è%ßàgG%Ò0¢à!X2Dááð!1Fþñ¾H¬¤qªbRN-(ÎUVý¼¬M¢òûTQöÄÏ©ÅýÇP¥ÉkvLë.M§v¨£ÉRIVÝ±éZ¸S[ÔÄBM1RÔVéK*QÄÃ2³ãÄ&=MÄ2L|^ÊF"¨|LR¡üÊ£+ÂUååÉÖúsj¡Ú"i]TÞHÝ¯niëoés&<ðÊ)7zbslTÝæßZs/ÎûÊú¨PÆû¬{eec1Báúñ6b®feeÃÇÒYyçWGáÞü]FÌ¸pÀR >ëkçKòrß_óßw ÇÄ0	wÍy	Ø×ZæÍóÿ=Mq»sCõ0¼ÔåØ]$q×Ò/¡) ¨Ü¬MîÁ¶áÛà>²Ê:k¤©:ýV»¡ßMÛ13ÆÅÅqØ®äýýlRôé¹ªX°¶ÜÝÔm-q©OK¨¯^¼p/ÜÈj_¾¤ÑÒ#Ñ®fKò~È'=}d1Ý·0Wëx{µÅÑJÄå¤ï2Êj¨·Ô7£9oT7XÀÕiÿ)/;ûé¬ðÊ¾í¨à:U) 3Ð¼m¦¬Ý±<ÿ<0+=}!=M+ÄÖeu}rQ¿-D"¬q÷.ãìeáJlìBß¹«¾ÿÖÉÃ&Ø)×¬êö#Ïë®Ó¶Sù5Ð¦y|ûí=}*ê ÑÝ.ÃNýµõhL1Â!{uÿak«ñÄÑ¦N|âÊ£1ËoA$ê;½£çý{1l3Í	UÈûô+ÇÙ'Ltä5³Ì:!W îû³î÷rø[f®m@Ù|êDdç4àç'6/T¾$VH5Ä×ju8#çàäjðßkÅ§&%ÔËr5fè:lØ®7HÑ# ¦IE¤¯²QÁG!µNdð~ÈVuñª½Cì¨l,É#Å.afÍT7V*§ðÙ5*RØ¤´²A_ÿ¬«ã¦ÏMCÄrNÂ,Ä8ÿ:¦1éReÉìÉéÀYíI(;(³+Ùû±Ø×Bì\*òÐ¡49q.i±\q~êÏ²Jð¥¬qÑMÜ ýt?êBÒ=}Då³èGðÅ.1¥ ½¥¶ÊÈ²Åa?ýRäf+<-@3d
-î×à3ÕýJÎEõÉ9)ªûÃ6øêÓä$dî«,ÄCCBÆ®³wä[léI4rÃÛ¥¢7È»ö° 229-üÈá¸3V¨ÙÉ÷ ²*ü4ò\!úË8°óÎÈ¸ÐJ~CPûµkd6ÑçOh6)>4FöÕ#2N×1ÌóPôPÊ%NSÐF¢	ÆKÏ%à;!½ö0{iÅGÁusÆ:1ÜÛi÷ØÉö/	gDyR Ãqc»²n3­²mÇ"Ù¹Øa\)±ÇâîqÁXÎh·áòÄ[Á5»6N$ðN4RCî»t\VðF6#N$~Böª¦ü¨ÉÕ8íRÁúµ³ëÔò&çü@$Sýoä)¿]=MÚi®GwwÀFÌ&¼¾}ps3µ ÅF«í¬lR*­òn¦¾:-{1FWýÖ¦¸NK«¾Tk,éærá~ÌÑ¯®O¶Vh·ÔÐ$¤´Ý°#EÐ®3u+bÚýK¦,¼ù­F5$TVUDÅUr}×AñÉPÐECsÎpbü²
:zXV,L7¾æ_Uî-ÚzÙuÓÍ{ÇBÒE.M'thØ¤wWìWhWlâØ[ØtW£Ðe´h2,ÌS?³+% ûÑÝ´}^Ñ¡îF¨ò÷= ÔÑ)>]²OYáK1JT .ÝsÉÐsNÏÆÝS;v_PªÚ¾vN800ûCî¤¹U;:æwVSBÊgaóm8~ãP*öñ"w¥C"0 õñjøÅÍC¡§DÉ5y¿#_Ø81 +ÍuW¢E½NÛ%gx^~;ÿXF øïÚÒïDg«âý±,©kª|¨£ì¬ã¹gpø=}òÝTYUC'!k­= xØÀª+§eÁó>!ùÑgÆàz.Ý 
jêìúËërÉå×s÷ca*-a¸D¾+ÿ\TcÜÂ{õ¤q¡ñ{pàóÕÐ6'frèrCÓÿ[A&MîJ¢oúïf­öðÐÚlpIs3Z©ñ³µLm±#Hµ²61)°Úó¯	@H=}Ï§Ò"ØA¾²ð}öÙ=}Á¯ öy;ké+¹n¿iÊÏÖ<ÛÌ¯_93láøBMrQî)6~M|zufq¢GiõR8÷J
°Þª´ÒUüÏ5±þ>)ø HNµrk¨#ø£È ¢Â^\Ól+IÄ­Þj-6!Ed+g3u^ zÁxcqkÍ&§KÏ«e.{'À;O~Ýs§ikýê0er% k-Ó\8ÓWB³¹õ5¾õ&§ñ\æòo>¢Å§i%~Ýwd¸d»«yúáyúÁ¤»«yúÁ´»«ì[åìrÈ«k	è¶óüËÇcÁ×iðW· ÐtÚçE ôU¶-4Xô2rEôNTäÞ×IôÄ¯èÞH[Îº?î%ÇxLD·Jâû/óÑ/#Q:å2:tüuÆQ8Æ©êjEïÕTÆ§!çájìsÖ¸M1§K×þ´E­¹-¡%R¡ÍÚlG%TtÊÀã*Óo?-ÖT'sa	ÅJ§Û§iîéPdOÃi[3ÏlÒ¶æXvÉÍÖ¡VÖ>Q;YHp;»¥
â
¼¿
2X!¤®|jmÔßgxP:*«¼ë7ßVEðÐ6 ùùðf´ ÄÑÆ_Þw}´8!¢l¢
Qrãàd²Öjq ká,=MÅ2sclÌï= 6·3!Ì«µfÈ]TWÆÝú«©åæUi,R0|®}B°k°V6
ä	Eö5¶5 ÁPº|¸¥?jAxWJæd¼¥@ªá¸ÅBd´;2ò0ÅÊ§6&HÊÆG*LrOÀQÕ!æ|D(·{\¾Á¿îóÜ¬»¼áª©½pðÝ2ç£ðªå$½³
ðª%7#ãAØhÂÛÛêv)<Y@)¬)øý;ñ@Y@£çM
l+¥Áöj»¡ÝÙ¸o¥ù\ok ý¼7lSá\Õ\]µ7n]ª»r]YÍ7HkÇ}×ó,6YÔ¹Á}£ñ&Dù ³u|'_(r÷Í&ò¾2j$T3CØ/cLòøU@Mï2K$@þóNdT/Ú2øIM0Íæöð}ßÉ~ºÿu&¯tÔÎd>tìë©ëY%Éâjgô²<óï¹ûÙFà¬¬Âïa]*ßwºcCh· «yl÷ÐxÝÈo~o4:Ö¸JRÿÈÕÊ"SíãìPð=}»¡%é »Õ¢ýèPðdù²8OÈ}8/\Àõ6bû¢ /Smû"k@1ÿtº+ER\>7~*ËØ¶
y²ûJ²ç£Xkhl%ýJR¯nï/kjò¹¹z}ä#¦õ6*ý9½4xJÒIÀJÆaE·êð­&¨Q£åJsJ±I$ïéFìSHö¢Õ=}b öqJjÍ¸àæjÜkø½/»kÕÀQ¹\ÜdøTb2ìx±uù9!Õ«¢¿o1usQé.-qøÀoÑ+JÑïÉY¶¾¯Ù¦JüwnJ$iÉ%ùñ¬rÎwÁu|#cõoSï§XÄ_IQqlPöçÚp4ËÇôý;¥ %Þµò®\©}\3ÇÞÃ»ä·TàYÒ$[ öºôwwâ¼5+å6¼º?ã)¡±@»èï ¼k2¯¸¤{¡ÊLë¬|«nøã,¼±´ÜA}­ÀÌ³&'á¹Ü7Ýhô¤«ÿå÷Y9Ì¤ú.|N¦úa îYu¦X¾7 Üaz(´ÜaËúaïÛ'°!ûÚ·-×Wý0\©«Ìê;¦õ»©½~ÐaÂdÎyµèÉ\«ôÃO¿¾ä­ð´ ÓÉ½OÅ}aW¦@¡lsÈ|cÂ:¡ÿ'uöL
]­ÙªÝW/*¡Nk³7!
íâ¡g=M³+ß{:¯äîêÂ.ÛÌ³Xjh~¢¸fñáâÝ­[%+Â§ÿ¸Âýwës= ýiÒHé(é\iZ¯äëeäK¤Ëåò?Ú®ù3_ç/ât­ Ýòv tþåcý	n ð¯\¹,¾xÁµå©¨	³»ª¨*îúÿXîß±ÖáÿlªöØQC
÷õ£Õ³ûf©vDT&TÑòõÑebxK3§Ç«Q¾P-ôB§QÌåPÕíçëÈtE]­Gn#h¹óvªíø=M÷ç:mÙãÓç¡¨§Ð±<mÏÄ¨óÅ¿|­ÆûÐ"Çlöª>&¼>|Ê2è+0Ê0° Êðê+C³ê«ÎB{¬õ"!Èð.#b¥Ìb¸Zæí(IáÚÞIxÆËcd\-EFÇè.!EBGOª?H#êÊ?2O@²õ&Y%MFÑþ|ÁPfë;F§E-øgF O%ÀÁþQåtÂæn:ÿaú=Mp6Jvú]n²|Z
´+XVJaì£sV»ÓÂ©Ùav?N¤®ÈùãcLýQ8}ØãNk¸ßGÔÈ^äÙÒ¾y8]Ù¹]äUS*Í6öÊÍL¸í×
v.pyEÆôð¤9*H>BÚ,)N×nx¶)ÆóèÙN%§í±T!aAÐ}@PvôèBFóð
åÿÞ
%çXMÔAcËlJî(Ø¨:Úy½ÑÀ¿QT P6VHÖUÖIÒ4TeIÖVIÆV@VT¶S>K²oSTÊtú$?7õÎðß²Õ6MÉ<:Ò6TúcWÏÅLÙRrFóÌr){I¹Ë
þwº.ÏG.ÉÈÚ6Úko^þÒ
÷rMy"= ãioÓ®ÜvDÄ9Læä!NLLÂÄCQFµu«OÇs,<ºà¾=MP×P.6´ÔÝö±q26>ÎÇë=M¦3úõó³t^)¾ÐÎýãv°Ëÿçîó"XV¶-øáóÒç[K* PçèËö~Xç~sHg8»Ø·Ñl1Ð1VDâMñgÀkV)í=M³/gÉS»e0Ð{t+²²anÄ	¦²áæi-ö¡ß¾¢õ= @0©ã= n	Z¾¢EÊç T\ûÕËÉÍ^~\-mÅ»à.¹Ú{çÎÇ¡m)Æ¶ñªÑæi$õO+õädÃ»ãåèºcÇé¬]rÕE©!'áêXÈF°p^·rCÉþÈ ÝÛ38õâÎ¿»ûüÀY-¯¡àXkL÷½M¸Kã¡ÑwO$æ¤ÏÍiêh¤ó ?|8*1SbêXKXtWja#yM¥x{ý[¥:7xrK]¢!vbê÷w§!ö>!ê¯^c¨~ëºôÈ<©´P= Ì$ìÌÔÁÆ6{Eå	¦yÎÓÌTvÉd®EÇ×Ñ­Ö§Mª¾Oc½ÞÏ?,ªä9éú æXbk·|Ëü4½ìrV¿ª		}íÓ¤¥S¨K]Ã×X±Ø|åÃÂø¶ì,É ù÷4aV÷6ËPÍ¶Q3²{±ÌQ±6Ï%wëÙúáÂ.ß\mdÇ9cÒÜìmûË5+Z² %ÃÞÑ	9úqX²Nÿæ1¨,õS 'èI ,=}(úQ³aß¿õS-\Ö3­mÅ¸Gá|p»Ð$¦$;ü>bÁÃ¹Û£X?h¿ÝõP¯l\¡ÿ8Ûðò½¥,k1KÅ¡¢R¬ö(Ò½öHë1¦zm¬»qÑ 9}ïÙÂ©Ä÷»Ú;L»/ßÀhüE$kÌòÌJ+"	&ô,ÊümÔ|bVÊéËO$V´ÃRêÕ3ýQyuÁ]J 5%Gv±þ	H?ÛÖL5ËÁË¼ÔPK¾Lb@"´»Íö3Yî²NkÕÿ"\Êñ.àß¿×Cc+=} #:PöÊkÛ¹YÉ&sdGñfÉáäú§5<çÍ¯öTJô
2S÷7¨äK7¸ç2qOZfo-óvv9åº+¥8tn³5,¥ohÖ-Áé)®Ëß<¢£sMn)ë[ÔÉq¡8÷ÂÛ+øÛë5QÙÓ<aøÔ	¡K'Ø>¦ÂI¶Â{ò6AÑû¨¸K#¸SÜS-îr¶><<jHöÅêü¡þö¢®Ì»n(ÏB'w³ø ø'ÅÛßª´vM!C³bÈê¬JÒzB6×mÚÉ°ô
*C7ÑL®%Ó']t0×ò¶fòiY>P"nÜ=MBÖît¿/G0­Ü=M%ÅòsºQCÜ_&âì1ÆÒÖ9@· Þ»òrNéÍ"·æ_ÄÝÀÕÚëdÙÉÇ«$ µ"ÙI¿Íó&VD×²Gn¶­©÷!ÇgÃZð«bùOhZÛn7-Õ÷KúRDâ·Lv³oÃ³,Æ´ß ®n 6¶{¢¥äaÑJYÖ<3*6x¯Qp®f¾lÛÿµÈ%áUÜÞV[Haß	KT;UP*ð ,àÃÃýwÊ#g)£ïÉJÈäÎÖÉq»ªÈO_MD ÊÓ#Z=MHÔµ
%;¥RÖþ= Öl¹ÊVp+'wê_	+<rp¶æJíæÇOPÑÆâ²ËoúB¶z»À17 Bcä¬¬Y$±2KMçI9çIÓüm÷õîÈ¶óEüz¬Ç5åPÕ:AìtÁI¿=MùpæÜ=}}^RÇºÔûóéæ¾Fõ=}KÈkyeÃ3+ù8lËáøVÝýÔþVMBÿ9Éð9ï?»áw]P#~síd!rÓó= ±GQzåWDj,³7.S1=MáCäïÖ4±YwLÖ²UÚØè+3y¨­«6}ìÎ Éì 8N Ç}Üð;µæêet3¬ ê¥ÂüBvkÖ¶Oè\áë@zlÜ[ÄB' håpÕ_Téå:UÅ±² ÕPê¶ æ«6£$ØÁµèÕÄèÂHoaÁámwP[ÙÝÐóÒ"eA=}{®7¼à$SíMaj­à£JÈ OÎKó+÷/QUð§âBÞ£sê?BÞ×(w¨å©Vù×OÔnñ&ä©jþ >¹@¹j¼#@GXqáÃphOBKb$@6qV¢¯$×ÓÜ+)SÒX¬ä/zÖ#¬¶ TvU7fÖ6 )ÉN© oaNÙëx¡||üaüO ßÎ¾9¡¨âgaÞS²s¦_\äýÅE#nL²aÖ¢èjàe´lM©hø! ¬')ÀðdÆ©§·=}7FòCkÞ4*×ð&"Xâ
ScÕ6Ã?x9þ#³=M£aIZáÞç/JÍg¨-ì"'ÞghN0ðügp¼®êÔ¾5ÂêoºÙ©o-æp«hÍqáÖ|¥·ç³È®é»Þñéñ6h}¼¦<4ÎB<Ä!¤p$ãñôÙªP­èÞÚ8¬Tû¿ÑõÁÛ[õìP¼§ù¬·ñÎÄÂqâ¬LçMàrêy"bÍó]Ã»àæ*ÕËbO|µïóspÝh¤ìemoJaýâÛ|.#âl³©ü|]À¶µÙ4vTbÑ¼ß2{Û=MÇ¶Û©Þ÷K£Ù]í-,ZÆKê¢ÙÌ³¥º@pç]ÄÜ{ªCËy°­èça°Ìb°*èßaÀ)iÚU£­Z	Ýyi]Ûô*U¶SÅólêê½R¦Û*©x}ü ¯¹þ ¼{£Cne¡ã°ð¡w£¹ùã0q¢ ·c´ÛÅ æN¤ßA¦¼*§*/¿âop³ÇcQÙ£¼*ñ p)þãª½°ëÎOêÌdf3²ËºÜÀÓ¸[z"uòG#Y¢¢¤»yµ×°×n=M=}©!ÉÞº£BË£ïjx¯tá]ª*Ó³V°ðê\ìºqÿ3áìÈäÁáí(ú©:jzgÆ1¿!~mòdâ´âTé±G'jÆ«Ã"Dª;÷ÀâTêûØÝ,#©þNWZrNæÐEV°Þ	=}q¨D(çÊñ,à¬P°ø£ÈVlÙ{ÍÚ¤2 ¤Ïd@[ähï³ï7Rs-P¬9&»Ïc¡åqJ¼->ÕNdàÒüÊ«EN¨Ï
käIÏÍVÍ©Ô,B"YI¾)ËÜ0ª²sxâ$ëÍ_Jó¥µÁ¥ëlÕr¡Üè4ªÅ¶éçFV×}WÛ{]=}Õå¨CpÁÏ(ù¨O;(>s¾Íàgý gý7j¢ïÕg[¦}áweiÏªhÆýzÆ=}¤XÉÜS÷Ïm%;ë¹×bX¬3ev>ØcuÃîáøÜÝù§£æ´ïýíþdô@<ê!æÈ-%jSp,/9}*ÈS9.æuEèMP]0 ·(µIBS¼iWyR±>¥ëñOha©pÇVèfy¬UãìBè©h ²ªÍÓ¤0Ã¤0 ¯}ÒâàÛMGøáÑ½òß©¯F,élzdgâ£a#ô¦óÄ»Ô#eK8¨DkÀ[Ùbsú¼/ªB·ÌaYCOäúö|Q_Ï<sº9D)]êWÇ[ùß· hFÛ·rÊãu¼P¸çÄ=}O-Ï	bGâÄk½ðW_xfÀ\»áÊeF;ú¶ýW«Ç¿äÆd­nêæ=M+ = }VåkX .,ç
¸ú)+jÓåå¾ºÅÓ÷>/pìym:ÎµEÇÑÝëw¨¾èÙàämq10ãs#TNU:¨Üâ¡K&æ=}¼}Ùmþv9d9¦¶è­:®ûDuø¶çOîbwÄÚd\Åî= $­¹¶Çù­	³:æô§°bÈu¥a½sx»ýópÛä»'?Ë[y½ ##Û×ðnAîL Ýpcqºa £c@i;ahxÙ½[äüx{¨= ìÞp¹ù¯Õ½ñ# èï<76hÀàØt'- 7gÞ$ib±eT|¹*¥">P\ó/Y¸%,'rý®+)dg¤
%*;B$úý@¨*á|¤ÉZMÁKè27¥@é«DÄUãRï0{èu)5à5'c²ù'Þ4ú
 ¾ ;J| Þ¡éÆ·üòÞ{Ñu1
õz»t4õãIôáÒ2ÚÜ/ð|>¼o³ø¬l±µ8G	þÉfHFÁóÍdÖ;J«Ò$Æ9ÕjÚòðùÖ-AGn Q{Qf!ÞC"! ³ù ¯WÕÙ0í¼Í<¥$I/o7ØO=}ûó­ÌÈåâ'ÞÄÏx¼ÔE¶Q®Ð*3"VÁAïÈÅïR´«T°-ëN¶®$»(G6 ý¯SV ºEäÎ8EVÞì=}U¦uzi¢#ôá
¯ G§ =}d¤¶´:­uVÿêÂÒ#ëA&ÁoÂ9Þ§©d#Åoê²Ò45KaX8]µ$Xöø° m]éÝ,
{k¸Ô= ä¯¾k~Üñ{cíZ?3¢¢8´çFOËvFð ¥#LñTaÑîûdíX¡ >ÌøÜ¢qÖÝ¬
øX:ÕD64õJ,ãð¯Ùé´6®ìÊ|-$Nq.,ª'õ ~*eûhôMOóMF "û*nT7¼iúUÖëÆù³¢P«U¸ö÷3Pa"öërë²ÝäAû³øv"à#4TÕÞ
@îN¯|ÿÉú|)èÚMÎ 2rb·Ñ2DCm6PØqæZæmífKø\}<Ø P{ÎÒÔ¯N+¿Þ­2&Á®á>ÿ^ÍÍNVM/¯è×æ½fMQ0è*wxOÅföÍcµºrªHwòÿ	·MòÞãeújì(Ãef¬ð³«<§nP­¯'oVw¤o+Æ©øíÿÕÜaúù·Ñ"Üù|76>Ò."Ê°s¡)ñÿb= MÝv¡h­[êdií" YµxÚçÍøÜX<SÍwÌ2Ê®leM.Ne¤/¿Ùåñ·Ú)¸ï¬[¬7¿r ÙÓÖùë©Íþ¬çDzùkìø^$qfÏ<÷)]½¨T%Þ$þ ¹Fã´<3Ü3 2Úq(ÊË8Áà¹¨Û1q¬>¨·t= @rO(ðÉá .8o¡~;þ²ûJºÙ ªã2÷fgÿyØHàªZF·dÌjþnû@héýª)'$5Ý%H^ê¢ûzó÷òD2a!{}Y8¢]¥ZCwx;GôÑÓ=MñÕJÜ®«cU¿S¨Oê$ÑòxsMr5æK[9a®á

¨upÒ¡wkwíCAù3åydTÓ#RcÉþkIýþÇPu3D+Dn%Hvi<è'Ño +ÇÉ­ÿÇ×í¯u¯ûdT]+nÍ©aÍ0(l»ª2ò¼qdÎÛ2¯?­@Ïn\nïm^òvì¸ñ!5åX¥ZJ7´Üòôm ÒóOß®Ôl½C·Þµ® #8ôñØ¥¢Ä±ÜyÛ> n-Öø½pÚÖÖôòó¶fÖõ6¶^VÕ×V]PIÑO.#ÞÌGv[OÆÉêbB8Ç<æ-ªøV¤ÅIìLG¶h¤²^V¸×V²3;B8!ìµZ¦ÜYV .-Öä±^V¨×«
uÀH±ë^&Ä· õ5Els»MþËj2Gø¶²L@y-î8ÓáGxr­= êv= eJD«qW}´Ê|1pN??ÙLÛn(yÛ© _Áf ;#QyFê{^zÈtpå½óP$ÞÇ¢æþý£þ³® &ÚÚgí¯Ì%ÁÖC ÀaÐHq>µ/ÓäØ[«9X!ëy*æx·5go3÷9å=}#êûsÚ1¯k¥afC)ë0e;aãòÎ7ÿ[þOmÔ¸R;/ÇhÖÍÔ×g·+eÉç <ÿëHµtÜG7Y\¶tWûîÅöc!µxü.Ø4ìîþ©¾Ñ3=MôBn ªÑçxóÉåz°ük	Uù%G8Ëy6Ø/Ä+,T%Ù!(ÎIÍ¡3$?µUºÅ>vµo7âõøär[Ï÷ÎÍµG	|Ð{¿Xa^o9 ´ì¯©Ü;ÑtãvM	ËSPÐ¶)&eÒýT°O@q=M8&,èj&ÊÊ}f¦´&Qd?xÖ[g6Û¾Yã2ã °£Ä«jªÄ£¬¬ÝëL|¢r8Ø[=MÝçæ½á6 ßb·;Ãy¦·ÐVIËõì²Û¦"Þ¤Íµéïé\g½Ð´Dd³g_{âÙé¼w¡æfÞòÜéÝáºl¼*&§b«ùÑÓæm¬õ×ØÙßé)á©»+FµM¿Þ<w;÷ãÊéin¶-±?9eùÈ[çÓ¬sËNò&û-8U^åï@xû¸üÏ2~ºgmé,0¹óo&SU·ÎEÏ  $ £·;t!ÿhky5ïC¦N´hÒeù¨Ø|ø<<ãNF%áúæs¥|®9êU:Ùw,ùÝBHGë+¯mÙù]ÓÐâWPÚÑðvwÇ3²øZha¶ºãâ5tWY½ø´8Nô¡¶£DAz'Uæ»*wÑÏ[n«tËfMÆ<ä+îÙ-$T0ó>W£8PújU»¿Êà*¨^Øâ4 Ç7-_¾CDdìt1= ®sv4jßgG¯Ò²'v>7Cjs)·>= 4¨ub%6¹Ü~7Éü®êÀ?SóvðæËRs­HïX·Am¿ â\BEO×´Íjè'CaâÃ<­yá½Hí©"²¡o>ÍÎÓÂ÷lC×à7Á¨Þ}T9Ìi×Q\¡#çÇ.ÎLÎ*{q&ò´nöªIPI'üþ¯%ÀÐÕ¶àÁp	Öc|z|ï´Î»§Î$â.ÿY¡´pÚ=MEGÀ1¡¾= WÌ[{OÉs®ÍìËØúãg½æïµ½P_6u&!ü+«ØqB|%i± ª©­cç÷]aã[¤\x¥æ¦¤úäs®Ìvpøød¬DØÔÏì°¶¼äip¼ÓÒ_YHètgj¨¾Ùi?ô[µëáÛaÞí~/|Kþ=MÞ=MßÛÀxùlBÇ­= jÕGÆZú¤ÁçÅV0OV!ÁÅ®Yaý½2¥xÑã°uF=}ÇJÅO³¼h]5q$Ó9pJÑ,#î¹2F¹=}fC]MjjgBµ@b¹2¬¹2ÄDì/M/Í¿æs2Í Ä=MÆ0M¿2-=MÊ³ÂsfD:¤R8'ÕÊHÛºkÜ¡/~-Ì=}Ïmí¡nÞWUæÒõZEQ]éÆ&=}¬qjuòÌs}¢^N±|
"çùÞQ!RªÚNþÚ¸+&Xñqá?T_?Tos àNº¬hqH\·FþyFþß5&h¥Nî5&
[\½È óÂ°{5æ°:T«úNÚ""}'¤nöLÕ½ð$7TØ±pÎé9AIlMéöAóËlëòa%g~¶üûì;¡íé ²ÙQÊ=}Y-È{àå* ­f4(=}FeÊ=}ïððx"ãV­wµHá¦Ë£9huDB7fù®Liõ8RÔD.f@amØ¦e×8~gMSYð$ÉõLdçívw³8gÅ9Gf_äÂ¯íLfçzeFtD9GXÛRÓg8øÈÝü	Ó Þub$xÓË¿e8:Ê_öÅ¸ -«¶wöuQOC'n>ÞgÏ3Jµ¾çfÔxÓÌ?b8B¶_q&· ð µnQ¡Üg5mQÏ./­´06sòp'o*HvHpì<¿ù ë?mïæ¤C4ÕêóÞbUSðâ÷"ø>«#j¦0VÏ9 Æ¹_ð·/p&6C©ÖÑ÷B*cÀò)¦r²ëeÓAÖqó0EäòOð%R1]ÙeÅhÙ+ÍÅ@Îiº÷o§~= ÆP7Ö= ¹ 	­"Ðx¹Gcâî6äÞñÍ8D1Î6æÂü:(´Ü:(J@ÈüÜ)Ú4V÷Ñ¥=}ÏhÍlUð6"YíÊhÅ¡
IéÀmöê½ö°
I ñ½C±
ï:
>¯Õ=}Ðöís wlUf = îåÃ®gð50Æ9×j®^sÒú¢Xv°ÈpGj]G}GbmGGreGG^G~XGnp7Æ×
W>×ÖX%ZVXVWtGõ¿9Ýà²
ðJïÕ´1ÁÕ=M­³õ³­½
,1øä¯rBVkßª3Ä®°õn&Q}ø>lÔô'Êá¡?°µ?p±?Øù¶Ë¶(m?>b4¨K
ÜÅQ@kT»øòáÕ'd±?£(Û¥lÔ?ùN= ´¨KøºýÞ Ï.{ÓIö¸6o= DöÅêËjüò{´@ ü­)p¡¾{D¨1êÀ¢)ã)£)qü j¡j º¡º .³|TG»7ø½È&îwÎ¯¼H<Óá+u~Þï#÷Þ»Á1H, î© ú³Ú1Ê¤Á1a.}Ø³Þ»Ê´Ê£ABR2ñDJM_¹ÍÎ(³ß1ýïlÄ¨#É½rk
çp¹¡¢¯þïLwmáÑÈÝ=}kÐ£ììèiÓ®ùöb·]g¨X8ßlKÛ¡\Ò"ü-îúÉËÙs)öÁÒð±üuú¢v;Í,Å¿¬Qª²Ò°ótuþÜ"oé¢ÉÍ2ÅÈ2'=MKø2²ôË5òò¿Þ}ûÉíI¶7¨ï'7mqø\  ìC¥µµê"ÂÝIû}üA|02dF=}Hbñ.ïÉäÀÿ¨]¬³ IØubZ"¿±çJhø{4ö±¢= ÓvRv¥V,ëcÂIä«úÐkÔZÂIQ©¬±ãx <Oî°³=}ñ*¢ÍýÁ¼ú¨«µx/«ýáüIÊP=MË¨>ù Ýßýnæ,9?àMÚ
ñÊáÃcr![º¼Ù¯ð·£­}ojãì= ![º¼Ù¯ð·£­}ojãì¸º\Em½ÞìïºÈ8s­©7¹0¨1¬Â(ä7kÎ2yÅ­Ð1Q}ø>lÔô'Êá¡?°µ?p±?Øù¶Ë¶(m?>b4¨K
ÜÅQ@kT»øòáÕ'd±?£(Û¥lÔ?ùN= ´¨Kød*_eÓIö8o= Ä(þ2{4@} .¨¥©¢ ìËÝ)p ÒëM{Ä¨1éúêÀ¤)Û))ï)¯)â)æPëNìmVMO3í#ÌqPú¼Z\q-´ âaÎ tÞñËÒ Ìæ[ÈR }Î×Ê^IÁøð¼<{q»ßç\ß¢5Tk
=MR½¸N©#Eøï|4¤Bâ¹mJ¡á° ãF	b×hËq¡ÌÄ=MëùÏ/=}elÁzÙws¨ÏßQg ­±~Ä³Ü!¡Ø¼A±æí»FC±±¬RIÆN¹Í	kw@¥®L(¶/æø9)u<â¹bèIË,Ëël­<µ¶Ä4%¢=}É¼Ó¬-ün]p¯"Ë)ßø"®ÇÑ«}¾ÜìÿyqåÊhVÕ¹Æ®ÙUe-yÜ	¹Ó ýî+U§#9JÝìê ßß¡zäó:NÌªÿv'óYú®Íf¢+PpÛõjÌV«¶Ã$+Z×ÈE_"Ó&æañS(»9vÐÖyRXíÈ´d'Úûâ¼î)l"Wz¯WÓºjW/YÓÙc¸]ZS]b»oèhsWVWóXUÚc¸ÝÆeOWÇuOw'YvY7òØ72×B×FZ^õWÅWÕW(æf3;^ÅM:ZOHØ²TOÄÕÓ7ÍÇÞvÈÄ|ó(Pr%yzÁ>>½¾u?NôMÀ¤ 1ôIYTªQìMÇ[¨WWËÄ2=Mb2U6;Q£ïúKd¡¶úKUf/¨ÑÞtü/¨ÑÜtün/¨ÑÝtü~/¨Ñ×tüÒ/¨Útü²/¨ØtüÂ/¨ÙtübHfõâ¶G«ÓÚ~9jmF7èÏ\fÏwuÈfEß²Ç®³Ú²9i3m>7Ó!aÐö]ÆSÝó´dÛµ®Q>õÊ6Î%2#$*Ö~Â&ô½Ô~¤$÷?tD}0Û¬mâj{òò|DÛäoÙCÙïw·(¼íù_ÍAÂ\¸ÚwrëEJSõ>5JÆÅêhÊEPOôJóFNÕó64ÇÕõÏÀ&{²U(äÖõ?÷ì'Õ)3uU@OäàªÅ9ë#;Xp"L<5ÚE@ÚÍy:ÇO¶æ%û¸×¦£Ä¢(íàa¶Ä×j$ÖÔ½T/­{Â& È°Rcº±è Îs&OÖ¿Ó×vÒÈ*	¿Èc ÿºè4ÆGoä2¯Ç¥ ëýü;ªÎ­Ù^Þ¹1õÁO"L	W"he0Fn:ÈðÄX / -×á_²i.÷À¾«0~.DÛÆw\JªÇ§Ã:)=M­þ	m3ÅQ	³Ò»6èL;T9ðºÿ©&w¬;îØéJ!QzØ(f¶5~STG¦OfR8bRÙæ-,L,öN=}§E*×o÷÷ót¿<çâ\àXz× ]kSç£RôÌá>nÓù£7
mÅÃ«Ü= yÃ[súDôb%®rq­KQ>+÷Uî,ÖßT3Ã©;hÃÐÃ= ¸=MJâ>CwVG
$å{s+1oRôæ±ù)Þ»½#"?s ¦hhÁåzú½äq½®#Ù#V¯¦¶2]Pô'üèbUd
÷clHGÁ°mº17å éiÛì»d¤M1·¨¸ÛË£oxBe*1{<t=Mo"nØÅÚÿ.ÛfM^¾[Ä.)&|ÑÚù(ôQß<Go.Ä¡=M²ìãkÂ´-Ì¡Kí ±þà0 wwDã+Oùj1	ãoÿP³[®éd#M~NÝ]ØÎº9Lk!òG÷µ	$F7%x±ñì·ÐFÅ=MP*«$';§¶L¤¾WúTQ(õ­6ã-ø©ÝØG¹Ünùs¶zeúPåÆiò¦É­u%Ø¶a@+ðÃ&ìpçíÝLC¦PÒós1sjÈu%M(Ó%Ô|Ýúe¹K¾d?ö¬èS0üfââÑEþÞM­Ñ<ÔPX©§êmcQg²fJ6½dF:-Òt5~9Äsmý{RÙ¾-â\È¡ÈÉÈ¾Lè¬.<t ,´bõû©0j T=}d33k ¶ÝÎGx@èt'ùnKü³ëün}¦®uGIa-©)Å¿ö?ßJZìþèîã<õõ:TëÁ  Ozv2D5s²Úe8{ÐÐä5ÿcæÅfi"TíFÕ8÷C§24ÑÓ¦ÂîHÃoó;3×î*Xmp«­C=}|­åcwÔoh9ø ²²»ß·}ÒüÓ8¡ÀtqKþga@©Ï¬H&¢èÜÔ½aT|°ºÜ.Ï3£ØðW8ìæC\G/°%¥RIüNÖØ?ÖDwãbõùxc«6\Ö¹ÍIvÑûIòúnPÓæóW:JÂ~&f!íãÁìI[6ÂA(pÿ»ãëlkaüZc­0w¶¨Ê¥M÷q°÷×R0Û ú/q¸sa³	kçx.©ø$»= ½nú= süfÊ½¦oÄë íaîO£óH#oèdÂ¬\æ­ZF®¨uûîÁAf/ÉÓG ÿÕKAÉa©¶Å
éøÜ;·­Wèº{<VÒV&ø =M7jh¶åà,¥là´ó(é áßòá0½m­{%Û¾»7Îºáý°J*(éÎÄ«è¯Yè/Ëáj^¹Å«{}¶C÷Ô³èo,¨Ô½rLðDÛ
åDëªoæÿ|@0è= ²@	OÉÈ¡;7è×Ü}½I§µµé/Haë¹%w (ÕS¨5F6®SR	-æ¶;ÚSZÖ×{ÆN:6;SVY 5@ÚÔOáV|é2æÖnèæRGælV{5æåÆQG6U.ÉvÖaè¦QG¦kÖm %Lû~"÷TqºÃðªß7ÏìiC+[Ö/ï}Ëa#F Ù!_jìÓzáL.= j¬Êâüö@÷}´ÇÓ9ÈùóÝ¬cª´¹Ârà%ÎPI¹S1Á$l­gJÚb9ë9;9{:Z±= Ísï§·( ûvIñçìÀ¹ªàÈg(ÙkÚ ÎÐÁñµ¹SüT¬X/ªß_Ù)ÌçBêçr*ç¦lÉÅ¥UdüçòhÉÒiÉ¾qIðÅ4 ¶þxö;ÅÛC¤ïÝÓ ç_= P;Ü3jßK¤e~øbVþcÁ/dÊbvÿx'ß·]%%ÁT~k{1këª'q\Ï5Y¡±0ÉÉNé).q¤Ðoy-f§qÏ>
Sþ÷&½«øká: Ï</QÕÙ©/ä¦Z= _ÆEó¼ÞÆjycÿú0Ì{¼Åù¾;Éº4·D1|SºÝs?ßÂÚ±WY¿6S-©G²z'oùB=}ü­+¡<¶"&:<4ÏÐÂºzyýàÃ¼«¤K_|Ò¨ µ£Ûpo.i/EúX;7§iÖl ¥à= =M{qòøêÄ¯¿ ÓJ9ë9c8{2±»FrÈvqàÔÃ(e¬q	TñÕ"¤½ß÷G§GFóçRO= gÎè¸<4BO° ÆâåÿS.¯Â*Ó"Ós¢Í©¯£öóüÛ<³çÿè²û¾«Oû"òH.=MûPËU$ófÛ-·®¢pAt	71ø¿LíÌ5	µ}{Ãs=M¿>OÄÄ÷'{¬6µ0Ï¤ø¦³3çW±~Óìö]FlËhëB¥¶ï«£Mð@ÔÜ¢B=  [Æ/Ç¦aÊ¥MîS:qAÝ»Ð¦
 ì= ÏZäKÔpÈÚä< *2ú}HÖ
}6YÌVnèÃòr¸ú9é=}O iëÊEel ç¼Dp½;°¸Y=}»4pÃ\¢,ÐðD®lsÔéçr
= H¬MIÎ;|~¾Hû!|ð«gÇ
ð!Te,Ê«9 &w¬P*vÐ1»Û|ûH^È.t?X¯#/*eSÛÊ¤>v_ÄÝãkèczvÒdkU«Í©²p/Ãc¾*Qº²OV» 6!àáªE·°øXöa8±YöIè¿HùÞ¤cÛ
ó6{ÏMWÞFHì×øÉÑx¦°ç}ø{6Ó3­$ÏÓ¾t0dO{cø© \×4fC­^Ú4@æã½äç¸$~Ê;SÎp!é¹L½$o¸ÓµàÛ@=}%
ëG n½³(#Ñs3=}óaÅuÕz #hr¦:PnUæþ·b¸ôÀå¢"}²í¾8W¤ $´]o	4D§µüS¦ îÝ¿¸uNí,;èZlÊÙ	N%ÚUzXKþøâx²»äÉ ÆÎW5ü©i½¿ÔCÂÉN)À:$¬ØxêDøc»|÷xuá§l£© ·oaßSd= ÚüL-þy»~¿=}]äÒÑ·Ï«t±º
þÜPù¬pr}¸FÛÎv{xÖ2/u2äú*³¶ìù­z¼³ÒðÇÈÊ	È«9TµÐZNV¼ëcØÝ¸ó^&d591C=M8)¥£s5xÈÏkÞNO:G5¹'ÏÞzæò¼9j¢<U¼Ð3ãhôÁ ï+êº¦ùÜ§3ûzâ}?yÒGÄüÂk£û<ï´¾1+EªM!:©Ä6àSlÝeeìÓðslº»ÞÇE¤ñÊø]ã8íÓNÊ¹^þ4E¼Ê]Ç¼:5Ï5ãf:2^Çô(õÏ!ºÊ(üî4Ç^Kh±TÖÐPä¥óý§i­ÏÀ%ÜÇßÏÂ¹ÌøJ³¦btÏ%GÕ= ÐósDL"/Y³rfHÜvWaXLUeb[½£¸W(eb y^e= sril{zÇÎÕÐÃÂ¹¼¦«ª±´7>E@SRIL/6-(!$çîõðãâÙÜÿýø
 %23,)VOHM:;DAüùæßØÝêëôñ~wvohmZ[da®§°µ¢£Æ¿¸½ÊËÔÑàåÞ×ìéòó=MúûPUNG<9BC&41*+ÀÅ¾·ÌÉÒÓ¨­¶¯¤¡pung\Ybcx}¥ ©¬³²ÍÈÏÖÁÄ»ºy|]X_fqtkj ÷þ	íèïöáäÛÚ50'.#"=}8?[Z·wWWYÑ2=MÄ2=MÄ2½Ä2=MÄ2=MÄº24VÔ\	xix]ùÉøWIdéø±øZ1f]øaÁAøø[áAÿ¥7s¥BmEBý7j§ÖG­vGcæ_"¨Â®^dò¬f
a:©+zåúâJ*ªà2Ô'Ò-rãâTß&T(ÆO.XS&Ar2J@zéCÉFEEµsÅåÅD½£E«#%Ù%DÃãï¥CÏcFcßÑ×eZaÙWÏF=M=MÄ2=MÄ2=M$1=MÄ2=MÄôSÐ=M]m^àg6)x
ükÝ)­,÷÷l»Å?ÄÄW}1kãÇÂÀÄ'= Duq²´ØÀæDu52~ªJww+U*Õ2Ã´×Í]nDti$=MeJÄh½·¤*ð³#ÐõòËÜ<Èõ)bÑíÒKwÎÊòÕ>L'c(]*¦ö?¢Õ=}&Ñ	}B¿z&Í1ðÄ0Þ@¿¥<[tx1¢ò=}½¨m'áùüªä½)KãþàpîyïÜ\éWÂ\shnW>{ve¸Þ;nÈXG¦xaX9Y7l^3hnW.§¤³Wç?Ù­9Y·c} oQàb×u	\Ð§MøóWØ»9YwÚ#iiðmgskWW</= ÛÛgYxxg_ÛÛgYxxgÉ_ÛÛ_xxgi_ÛÛ_xxgiÑfï:[h»8eèéÊO7bÕ(îÆõ¨ô®ëÏ9X\C°»p-ÇÜlÍGuõÃ
àj¯·k=M#âãåo¸TòeÂ?ï½ñ9ã1þü*¥ÁEÝuÑüREA
BAé¥7áRÿñÆÿùåe+JªÄÔ®bëI­Ð¼M¯¨¬zfKºuk¬ÚW.öÂÁåÄ2=M=MÄ2#1=MÄ2=MÄ2QE8Ðèa³ß¨ÝµOa\´·iÕÚsÓf}ÓZe¸d^¾l×Â/[be/Þ¼·lm·= SÝÇt;´§Xá8m[÷t5Ø±ÏXæls[F]\d×^MÚn'^d¯A°TT~ÿUn,áÁÿf,þ¨§ô+NABÿä¹ËúHooqv(Þ?ò±ºv,oNù<<mñòÉ$=}I8lJü³ª
±«÷ß0ÀôE´òð£±$ïVïá-¾#-âmãJkNuNªßR.ÀB+:]Èô@´ÌåÈä%ÆÃ 4åÔ)½0F/¦DúMÍlÒ'õåR1b5¸£|³K5Ki8¬è§*B<jí2OªSjFÊ4ÈÓ|üò.Ö@ú"Û¦ F ÝÜ;Ö=M¸ÐçãÕI,Gï¢5oUýëãADë~z­P¥Pq´ª­^ú !ÿÆk/*vB&jQ"²9V¤V¨k¶LràT	ÕÈÀ¤|c µo~¬é±]ÐÚÉ)î²)Êi]kòÔïTÛ
l#Ý½*'Ø0|ðD$-8öÀí-Ô£j)v*æ1$ËÄ¦òñe*ÑÀ°Á|4+¨A»êòóª¶ª¤ë;|À©¤üm£m%OÃÓf#ÙàÈ,pS^l:&74Oo×;rá{ÕjW>ï.Y×Ðà;qªá±VÄz°ÁÉI6È:uHY~ÈÆè#÷:ªA9Ép3Ñ2®wi¸äGoðæ;úïKß¸7«o_WWsø$ºÄ1s-=}¯òEsn_xÛg_xÛg_xÛg_xÛg_xÛg_xÛGMr¶sèãfZðÒj5Ü&mÖ*ÏBB1¥Â^DKí,¹Q£ÂBfTì+ýQÚ Ì÷Å¸]5,å±Ûì\ó= y¦;ü<
«çI¢¥¢rÀþû3ç)  ÚbÏ­ù¡e´P§ª-WXÿãöZååîÓÐâ&­O£PÚ¶àE°Ü@æ|@×Å°Ý4ÀÞm0äi=M·ªñGy»íu~¾7Ì âûä{F¤qûAôSÓÇ= õÕoR¨nÙVHæ$¶^×UãojºÀÉ:Ãm#H)=}sqJÄãÐÐB¹¨&qú!°å?¿,'1mzFW^þCu3*É=}Å-äDó²Ò¹H&¥9X51pRå¿6nMkÞUVc,ØºbäpHÒ6Àáú+Àá§A_²s -2mÁÊ²Äå/»B/ùÌÌ±À²Ñó­1íµò)z±¾pb¹êºÃ	ÌC=MãÜ1Rrõ6>PmêÈ¨7¾|«ßýdÖµ¯q­;¦ã}~î:ú)æºú'hÐ¼U	'_E»{Rß=}ûÂ5Ê©u®¶ ËãjªY~ã~Qa2¯ÀÃ²\ tùóë­Â]äøcuÒ£ ÓÉÞ¤qÅÅ)óÊ¼põÊIãQ´úºÝÇ-Ï-´6·ò}¤ÂÂwþc,ÂªCµ_ùø%ìö1¶ýf+²Bd@Û9Ïlx¡ÒgùÚþÛ«{7k»ã¦> £y}|.7ê*&¾¹ê(àÐ,UA'EË{d¢"@!®I<ìLµ¡ÈÌ7íHí¼&=M¡±,-=}d\óXÄõT]ë¢>e5b}jÆAn/lZ..dWºEþã(F¹ÇÈ¨®çng[78Üô8¥6yÎÎ¹= {r¶ñÕìq²á&BHNÛíÊ.y"¼0.×#9bHb«½ëJAÔhn#½móÞ8#Q·Îª¹m= &¡³ã¼ø
JñT$ø03üsÃ¥M|$¼.Y¼Ø>	´.Eï=}[o¯ÉKt=MÜ)=MeÉ5§
¬&5]¼*0ÚÄ=}m*³ÕÅÖbÂoG°Ô]ÚAøxWÁëi©ä÷ ÙÁû=Mü:d ;[îÁ H¥]*¹jþ²ýph,Æ}ð@©¬Î@$Y>+ð	ÐÚ|^µg¨@ªÔ{gìîX§DÛ«¾=M,©¸%¥°´ÚL\.ár£rOämb³g¤=}½¹j¼ì_úåÄ?Í¸	ì4¹2yÄC[Í{Íg³=MÍqÎCN_Òçø´CÅ2ÅÀî8WÐ'Ì§÷4æFJEZNeàÞ¤ÞPí¹/lÈ¸f úì·«ìGüí©åìPÁØt¨¢!d§Z4?÷¨·g«­2üq'é¿x± ÍZA÷2ts!aÜñ/½²
+»g×÷_1.2bMªn6À@Øz4¯æFXGHçÏ4îFN?Rå?´8É~k»ò\d& ¾¾!ÊÄ[vGe×è/ªHà@= V+I_ÕsÐãIx65ÆÚÏ#rZ^º.ý.S"¢O;\M)cÓ¡ÓyÝ fI?zTHuÔ~5ÞkÅâ¢áÑÖ´àk(ï"L"4kÝ¤IÒëÇ©p Y¯¾Ü¥õ=Möx}èªo®&¦dõìý 9>ncr&ú
îCnà°;ýäJHÊÚ®ûÜISO¼ÿB)Îyß^ª¶ö
2t÷Ê0lÕ³tEâMPñ¶Ù¶×¿Slá±Æ2Öï =}ÕÖoé{Ö5fÃ)(òv¸oÅÌÍú2T&8Ë0aC+-Íï¶¹ÍsÎÇüN	ÒSÆ48¿£0üPfOºOÖú¥BCV{_I>#VVIbe ìÖi¦¿7Op¸tÂvó{ =}EÊ5tsxtèæZöå+ðþºdÏúØý°ö­Þ*ùêìq÷¬îw=}sZÆÎÇ¾)s"Q¾á$8(ü ê^5×r¤?BR¡9}@¾mÊâÏ³}¶äXu??yf$mCuÕ6°7µ6¸FQ.â¹Ï¤Ëi+ÓbSzS~:(6²ÄM9f;ÆðÆÇ6;ÖnSñ{ 8O.[VXV4OZKÆ-yÚOPn=}R3NO^¼Ut·¯Î¯Ö_P»9vóNQR%ÖãÞNNaWãYª7{[ì¼Ëò"rs¢%«ÍçÍÑnî{m¢R;Ú!}aÅØzr'YÃdõÏ5úÚCtU Oqçö^eµúSd(aÚ$âËø4¯vgÌ»Z´)Ó ¯}¬!ë©¶É=MA#P¥NDVZÍXàUÜ(æ8àHXhþxø
¨¸ÈUXOhIxK=}7¨A¸CÈ%Øèø-'(183H«X©h¯xµ£¡¨¸È»Ø¹è¿øÅÓÑ(Ç8ÍHØèø(|8zHXX^hdxbpv¨l¸jÈÚêú
*~:xJZZ\jfz= rtªnºhÊ­Z§j±z³¥ªºÊ½Ú·êÁúÃ
ÕÏ*É:ËJSZQjGzM;9ª?ºEÊ#Ú!êú
+)*/:5JðÚöêìúê
ØÞ*ä:âJ ZjüzúªºÊÿYiûyù=M©¹ÉïÙõéëùé	×Ý)ã9áI$Ù"éù	,*)096ITYRiHyN<:©@¹FÉ¾Ù¸éÂùÄ	ÖÐ)Ê9ÌI®Y¨i²y´¦ ©¹ÉYY[iey_qs©m¹gÉÙéù	)}9wIa &®¤#«#¨¤¢¢½Ç¢## ¤¨ ®#  ¦¥ ¬XcøYI&à86Ö7µwÖÚ{Ú:iÅ¢uw^ÛÐÈ·»ÐukC/·âãXÚt®oÊÊ]¿Ùó¦ºÅ7ß%\ºÅxÍÿyew5xf{¯osVoÊ
S^Y7ç = zÇ9kX8=}:Y8]9j!§]uªÅ­çm÷ ýànW` });
  var imports = {
    "a": wasmImports
  };
  this.setModule = (data3) => {
    WASMAudioDecoderCommon2.setModule(EmscriptenWASM, data3);
  };
  this.getModule = () => WASMAudioDecoderCommon2.getModule(EmscriptenWASM);
  this.instantiate = () => {
    this.getModule().then((wasm) => WebAssembly.instantiate(wasm, imports)).then((instance) => {
      const wasmExports = instance.exports;
      assignWasmExports(wasmExports);
      wasmMemory = wasmExports["j"];
      updateMemoryViews();
      initRuntime(wasmExports);
      ready();
    });
    this.ready = new Promise((resolve) => {
      ready = resolve;
    }).then(() => {
      this.HEAP = wasmMemory.buffer;
      this.malloc = _malloc;
      this.free = _free;
      this.create_decoder = _create_decoder;
      this.destroy_decoder = _destroy_decoder;
      this.decode_frame = _decode_frame;
    });
    return this;
  };
}

// node_modules/@wasm-audio-decoders/flac/src/FLACDecoder.js
function _FLACDecoder() {
  this._init = () => {
    return new this._WASMAudioDecoderCommon().instantiate(this._EmscriptenWASM, this._module).then((common) => {
      this._common = common;
      this._inputBytes = 0;
      this._outputSamples = 0;
      this._frameNumber = 0;
      this._channels = this._common.allocateTypedArray(1, Uint32Array);
      this._sampleRate = this._common.allocateTypedArray(1, Uint32Array);
      this._bitsPerSample = this._common.allocateTypedArray(1, Uint32Array);
      this._samplesDecoded = this._common.allocateTypedArray(1, Uint32Array);
      this._outputBufferPtr = this._common.allocateTypedArray(1, Uint32Array);
      this._outputBufferLen = this._common.allocateTypedArray(1, Uint32Array);
      this._errorStringPtr = this._common.allocateTypedArray(1, Uint32Array);
      this._stateStringPtr = this._common.allocateTypedArray(1, Uint32Array);
      this._decoder = this._common.wasm.create_decoder(
        this._channels.ptr,
        this._sampleRate.ptr,
        this._bitsPerSample.ptr,
        this._samplesDecoded.ptr,
        this._outputBufferPtr.ptr,
        this._outputBufferLen.ptr,
        this._errorStringPtr.ptr,
        this._stateStringPtr.ptr
      );
    });
  };
  Object.defineProperty(this, "ready", {
    enumerable: true,
    get: () => this._ready
  });
  this.reset = () => {
    this.free();
    return this._init();
  };
  this.free = () => {
    this._common.wasm.destroy_decoder(this._decoder);
    this._common.free();
  };
  this._decode = (data3) => {
    if (!(data3 instanceof Uint8Array))
      throw Error(
        "Data to decode must be Uint8Array. Instead got " + typeof data3
      );
    const input = this._common.allocateTypedArray(
      data3.length,
      Uint8Array,
      false
    );
    input.buf.set(data3);
    this._common.wasm.decode_frame(this._decoder, input.ptr, input.len);
    let errorMessage = [], error;
    if (this._errorStringPtr.buf[0])
      errorMessage.push(
        "Error: " + this._common.codeToString(this._errorStringPtr.buf[0])
      );
    if (this._stateStringPtr.buf[0])
      errorMessage.push(
        "State: " + this._common.codeToString(this._stateStringPtr.buf[0])
      );
    if (errorMessage.length) {
      error = errorMessage.join("; ");
      console.error(
        "@wasm-audio-decoders/flac: \n	" + errorMessage.join("\n	")
      );
    }
    const output = new Float32Array(
      this._common.wasm.HEAP,
      this._outputBufferPtr.buf[0],
      this._outputBufferLen.buf[0]
    );
    const decoded = {
      error,
      outputBuffer: this._common.getOutputChannels(
        output,
        this._channels.buf[0],
        this._samplesDecoded.buf[0]
      ),
      samplesDecoded: this._samplesDecoded.buf[0]
    };
    this._common.wasm.free(this._outputBufferPtr.buf[0]);
    this._outputBufferLen.buf[0] = 0;
    this._samplesDecoded.buf[0] = 0;
    return decoded;
  };
  this.decodeFrames = (frames) => {
    let outputBuffers = [], errors = [], outputSamples = 0;
    for (let i = 0; i < frames.length; i++) {
      let offset = 0;
      const data3 = frames[i];
      while (offset < data3.length) {
        const chunk = data3.subarray(offset, offset + this._MAX_INPUT_SIZE);
        offset += chunk.length;
        const decoded = this._decode(chunk);
        outputBuffers.push(decoded.outputBuffer);
        outputSamples += decoded.samplesDecoded;
        if (decoded.error)
          this._common.addError(
            errors,
            decoded.error,
            data3.length,
            this._frameNumber,
            this._inputBytes,
            this._outputSamples
          );
        this._inputBytes += data3.length;
        this._outputSamples += decoded.samplesDecoded;
      }
      this._frameNumber++;
    }
    return this._WASMAudioDecoderCommon.getDecodedAudioMultiChannel(
      errors,
      outputBuffers,
      this._channels.buf[0],
      outputSamples,
      this._sampleRate.buf[0],
      this._bitsPerSample.buf[0]
    );
  };
  this._isWebWorker = _FLACDecoder.isWebWorker;
  this._WASMAudioDecoderCommon = _FLACDecoder.WASMAudioDecoderCommon || WASMAudioDecoderCommon;
  this._EmscriptenWASM = _FLACDecoder.EmscriptenWASM || EmscriptenWASM;
  this._module = _FLACDecoder.module;
  this._MAX_INPUT_SIZE = 65535 * 8;
  this._ready = this._init();
  return this;
}
var setDecoderClass = Symbol();
var determineDecodeMethod = Symbol();
var decodeFlac = Symbol();
var decodeOggFlac = Symbol();
var placeholderDecodeMethod = Symbol();
var decodeMethod = Symbol();
var init = Symbol();
var totalSamplesDecoded = Symbol();
var FLACDecoder = class {
  constructor() {
    this._onCodec = (codec2) => {
      if (codec2 !== "flac")
        throw new Error(
          "@wasm-audio-decoders/flac does not support this codec " + codec2
        );
    };
    new WASMAudioDecoderCommon();
    this[init]();
    this[setDecoderClass](_FLACDecoder);
  }
  [init]() {
    this[decodeMethod] = placeholderDecodeMethod;
    this[totalSamplesDecoded] = 0;
    this._codecParser = null;
  }
  [determineDecodeMethod](data3) {
    if (!this._codecParser && data3.length >= 4) {
      let codec2 = "audio/";
      if (data3[0] !== 79 || // O
      data3[1] !== 103 || // g
      data3[2] !== 103 || // g
      data3[3] !== 83) {
        codec2 += "flac";
        this[decodeMethod] = decodeFlac;
      } else {
        codec2 += "ogg";
        this[decodeMethod] = decodeOggFlac;
      }
      this._codecParser = new codec_parser_default(codec2, {
        onCodec: this._onCodec,
        enableFrameCRC32: false
      });
    }
  }
  [setDecoderClass](decoderClass) {
    if (this._decoder) {
      const oldDecoder = this._decoder;
      oldDecoder.ready.then(() => oldDecoder.free());
    }
    this._decoder = new decoderClass();
    this._ready = this._decoder.ready;
  }
  [decodeFlac](flacFrames) {
    return this._decoder.decodeFrames(flacFrames.map((f) => f[data2] || f));
  }
  [decodeOggFlac](oggPages) {
    const frames = oggPages.map((page2) => page2[codecFrames2].map((f) => f[data2])).flat();
    const decoded = this._decoder.decodeFrames(frames);
    const oggPage = oggPages[oggPages.length - 1];
    if (oggPage && oggPage[isLastPage2]) {
      const samplesToTrim = this[totalSamplesDecoded] - oggPage[totalSamples2];
      if (samplesToTrim > 0) {
        for (let i = 0; i < decoded.channelData.length; i++)
          decoded.channelData[i] = decoded.channelData[i].subarray(
            0,
            decoded.samplesDecoded - samplesToTrim
          );
        decoded.samplesDecoded -= samplesToTrim;
      }
    }
    this[totalSamplesDecoded] += decoded.samplesDecoded;
    return decoded;
  }
  [placeholderDecodeMethod]() {
    return WASMAudioDecoderCommon.getDecodedAudio([], [], 0, 0, 0);
  }
  get ready() {
    return this._ready;
  }
  async reset() {
    this[init]();
    return this._decoder.reset();
  }
  free() {
    this._decoder.free();
  }
  async decode(flacData) {
    if (this[decodeMethod] === placeholderDecodeMethod)
      this[determineDecodeMethod](flacData);
    return this[this[decodeMethod]]([
      ...this._codecParser.parseChunk(flacData)
    ]);
  }
  async flush() {
    const decoded = this[this[decodeMethod]]([...this._codecParser.flush()]);
    await this.reset();
    return decoded;
  }
  async decodeFile(flacData) {
    this[determineDecodeMethod](flacData);
    const decoded = this[this[decodeMethod]]([
      ...this._codecParser.parseAll(flacData)
    ]);
    await this.reset();
    return decoded;
  }
  async decodeFrames(flacFrames) {
    return this[decodeFlac](flacFrames);
  }
};

// node_modules/@wasm-audio-decoders/flac/src/FLACDecoderWebWorker.js
var DecoderWorker = class extends WASMAudioDecoderWorker {
  constructor(options) {
    super(options, "flac-decoder", _FLACDecoder, EmscriptenWASM);
  }
  async decodeFrames(frames) {
    return this.postToDecoder("decodeFrames", frames);
  }
};
var FLACDecoderWebWorker = class extends FLACDecoder {
  constructor() {
    super();
    super[setDecoderClass](DecoderWorker);
  }
  async free() {
    await this._decoder.free();
  }
  terminate() {
    this._decoder.terminate();
  }
};

// node_modules/@wasm-audio-decoders/flac/index.js
assignNames(FLACDecoder, "FLACDecoder");
assignNames(FLACDecoderWebWorker, "FLACDecoderWebWorker");

// node_modules/mpg123-decoder/src/EmscriptenWasm.js
function EmscriptenWASM2(WASMAudioDecoderCommon2) {
  var Module = Module;
  var out = (text) => console.log(text);
  var err = (text) => console.error(text);
  function ready() {
  }
  Module = {};
  function abort(what) {
    throw what;
  }
  var HEAP8, HEAP16, HEAP32, HEAPU8, HEAPU16, HEAPU32, HEAPF32, HEAPF64, HEAP64, HEAPU64, wasmMemory;
  function updateMemoryViews() {
    var b = wasmMemory.buffer;
    HEAP8 = new Int8Array(b);
    HEAP16 = new Int16Array(b);
    HEAPU8 = new Uint8Array(b);
    HEAPU16 = new Uint16Array(b);
    HEAP32 = new Int32Array(b);
    HEAPU32 = new Uint32Array(b);
    HEAPF32 = new Float32Array(b);
    HEAPF64 = new Float64Array(b);
    HEAP64 = new BigInt64Array(b);
    HEAPU64 = new BigUint64Array(b);
  }
  var base64Decode = (b64) => {
    var b1, b2, i2 = 0, j = 0, bLength = b64.length;
    var output = new Uint8Array((bLength * 3 >> 2) - (b64[bLength - 2] == "=") - (b64[bLength - 1] == "="));
    for (; i2 < bLength; i2 += 4, j += 3) {
      b1 = base64ReverseLookup[b64.charCodeAt(i2 + 1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i2 + 2)];
      output[j] = base64ReverseLookup[b64.charCodeAt(i2)] << 2 | b1 >> 4;
      output[j + 1] = b1 << 4 | b2 >> 2;
      output[j + 2] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i2 + 3)];
    }
    return output;
  };
  function _INT123_compat_close() {
    abort("missing function: INT123_compat_close");
  }
  _INT123_compat_close.stub = true;
  var __abort_js = () => abort("");
  var __emscripten_runtime_keepalive_clear = () => {
  };
  var timers = {};
  var callUserCallback = (func) => func();
  var _emscripten_get_now = () => performance.now();
  var __setitimer_js = (which, timeout_ms) => {
    if (timers[which]) {
      clearTimeout(timers[which].id);
      delete timers[which];
    }
    if (!timeout_ms) return 0;
    var id = setTimeout(() => {
      delete timers[which];
      callUserCallback(() => __emscripten_timeout(which, _emscripten_get_now()));
    }, timeout_ms);
    timers[which] = {
      id,
      timeout_ms
    };
    return 0;
  };
  var _emscripten_resize_heap = (requestedSize) => {
    var oldSize = HEAPU8.length;
    requestedSize >>>= 0;
    return false;
  };
  var _fd_close = (fd) => 52;
  var _fd_read = (fd, iov, iovcnt, pnum) => 52;
  var INT53_MAX = 9007199254740992;
  var INT53_MIN = -9007199254740992;
  var bigintToI53Checked = (num) => num < INT53_MIN || num > INT53_MAX ? NaN : Number(num);
  function _fd_seek(fd, offset, whence, newOffset) {
    offset = bigintToI53Checked(offset);
    return 70;
  }
  var printCharBuffers = [null, [], []];
  var UTF8Decoder = new TextDecoder();
  var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead = NaN) => {
    var endIdx = idx + maxBytesToRead;
    var endPtr = idx;
    while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
    return UTF8Decoder.decode(heapOrArray.buffer ? heapOrArray.subarray(idx, endPtr) : new Uint8Array(heapOrArray.slice(idx, endPtr)));
  };
  var printChar = (stream2, curr) => {
    var buffer2 = printCharBuffers[stream2];
    if (curr === 0 || curr === 10) {
      (stream2 === 1 ? out : err)(UTF8ArrayToString(buffer2));
      buffer2.length = 0;
    } else {
      buffer2.push(curr);
    }
  };
  var _fd_write = (fd, iov, iovcnt, pnum) => {
    var num = 0;
    for (var i2 = 0; i2 < iovcnt; i2++) {
      var ptr = HEAPU32[iov >> 2];
      var len = HEAPU32[iov + 4 >> 2];
      iov += 8;
      for (var j = 0; j < len; j++) {
        printChar(fd, HEAPU8[ptr + j]);
      }
      num += len;
    }
    HEAPU32[pnum >> 2] = num;
    return 0;
  };
  var _proc_exit = (code) => {
    throw `exit(${code})`;
  };
  for (var base64ReverseLookup = new Uint8Array(123), i = 25; i >= 0; --i) {
    base64ReverseLookup[48 + i] = 52 + i;
    base64ReverseLookup[65 + i] = i;
    base64ReverseLookup[97 + i] = 26 + i;
  }
  base64ReverseLookup[43] = 62;
  base64ReverseLookup[47] = 63;
  var wasmImports = {
    /** @export */
    "j": _INT123_compat_close,
    /** @export */
    "c": __abort_js,
    /** @export */
    "b": __emscripten_runtime_keepalive_clear,
    /** @export */
    "d": __setitimer_js,
    /** @export */
    "e": _emscripten_resize_heap,
    /** @export */
    "g": _fd_close,
    /** @export */
    "h": _fd_read,
    /** @export */
    "i": _fd_seek,
    /** @export */
    "f": _fd_write,
    /** @export */
    "a": _proc_exit
  };
  function assignWasmExports(wasmExports) {
    _malloc = wasmExports["m"];
    _free = wasmExports["n"];
    _mpeg_frame_decoder_create = wasmExports["p"];
    _mpeg_decoder_feed = wasmExports["q"];
    _mpeg_decoder_read = wasmExports["r"];
    _mpeg_frame_decoder_destroy = wasmExports["s"];
    __emscripten_timeout = wasmExports["t"];
  }
  var _malloc, _free, _mpeg_frame_decoder_create, _mpeg_decoder_feed, _mpeg_decoder_read, _mpeg_frame_decoder_destroy, __emscripten_timeout;
  function initRuntime(wasmExports) {
    wasmExports["l"]();
  }
  if (!EmscriptenWASM2.wasm) Object.defineProperty(EmscriptenWASM2, "wasm", { get: () => String.raw`dynEncode01dd21c54d17j¢>¡-é!Dt 9&W U§®}»/6|ºì,ÜÐ*ÝÙÂ:C#ÈEÅõkµÄqÁ¹BCdq$GPPxÚý¾ý­B{jð=M¸ìOÑ-Ia,¢áÅ	Ó®µôEù= *f®Ø"þèÒ ËøÓÉÄàó«¤¡ù|þ«ôñ«´ÁÜú¤«ìe«p±§W6(¶¢ÏÑIZ»¥'T28òÞ6<±*h²ëHñ'q­©ññ+9LÏ8n'!ò©åP.Þot__¹§ü 0J]ío Zï óÚºM´õjÈ¿n)å½ðN\]óÐÖ]±<¿_>»5Ûÿ-'2[HÕo×m}&­xÎÿú&ôì¯ /ý§iÂÐÈRB÷¸M°G÷;;T8kB7Ã¯QûzL´¨ÛÍD9$EnA¶¸ûÃv4òCûã¨¾YcÐ>t2çZéÂ{¬½«K­ØB6cvpR=}vªã4ÀP¿Ø»ä4ûwÑ½®üªä~Ô±CÇJÓª±.NÉ\*±8jècª= |_VÃK×ã2)§}¼gb/!ôÀV~:0-ÈÀu²Ì/@LO*ÃL1?çRM ljÀw
K<î	¼G$ýÂ¿¸É´g¢ô°rTªS¨Ð²éfªm½y
|~¦À?Ä;Ä¡gmjê'IhÅüO0b¢¹1ÜÎhj÷ÓÚ:rþ^KÓYÙºÊ¹«IÚ
Ú©»WõªÁÞ\vvw+Ô^¤hÄ|´Dl*6¹2ÌðPF¼)\HQcQu%Ê,Jd¾7«Ô=Mº®nø½ÞÈö6×­Á?ì EôQÞ¡éRÝ¡W*muú®¨ ñsÊWÂÌ5Î= v[x¨}\¦Æã£Q>wÀBÁ×(~;Þcí¹«
µËMµ;×ý¢¬²ùä#ÎöúëÆê<|Z,ªq1ldõtpNnÑL³k?Ü=M ¡Eõ¢ñVYÏ þH_Bî)/¦'aP= Ôæ|vWh ÎKQºP¬l¾ß®mñ9ÊA¥»-BN*´.bÎ)SÚ!AY?b=}Ù/ii·J9+cRòô
Î¤íÐäsÊsùH43í~¢±_r¦Îrýâ~d8c¨ÇMéBaJ-geÔz
 õPðð¿ç§d'´1; {ÑÄÐßëvïuøOªf2ð¿áâ9ú¢)=M2Î=Mí}YíUbia½øy9Ø'{Rud Éß$Ïi=Ma±n·ìæ(®¤ûÑz9k+íB©ÀòÑ¿ÕÇ*®ò[.¤íûF~¾~PËX¤7ãÚTE­N=}¡?½E«Â(c#§	åq4gQzx÷±[
hë¡eYÌ9] ÀGû¯¦õ0DÖmC=MF³XpÈ¾XéÔÏRØïwµð¨ÉrH~ô8ÂêxéÆ«g+oQXÌËïvòpØ=M)/"T'48!QòÑ¾ré½òR=MPx®5Ë»ó= à?k$?Vª= ¸Iæ§gY;ÈQ®q¹¼"t¹§;	ÛKÖ= VtéjÃ(ÖaM9Ú3°ËTÃ3ë=M¼ÉâÐ8V¥«Ðë¬|òX3¯ÐâIËzb}h&~ÏÙÄ§dÃMBL¢W= vÁÇ&ÏNÉ	1²_èÆðÔ£.%3¹ùÞ^9]i^5ß{¢3{2¡Î;pmþænû?Uï:Zs0£	o7âëü2µhý9f×I]>bd ÃY6Ù$ªâ8L=M/´ôÔ~XMºM:@ÚçW?× ÁóË]Ð\ÜæÑF¥7. EXU? ÝxØ²ËïËªÐÈó¸3y!Q¸*H¼ð¨·cèâÉ´ 8bÛW<Ó6§ÈgòñÌ& ä;;ÌÄ9 ×³þ(\,zþj}zS6}µlkñ4þpêñ?0¹´zõíoÜL¹n¿ÜäÕL×[MZ>ÁKæµIØ¥pÀù¦Ï ¼ºòÏ«ð¯öþÞ$-
nm;hÄzEL´9¼Ìû ÅµºÎ¥½Â©»~>µzt[¼É	NèUÈ­fØÔn£Ç]e?¬ogM¸»ïM.}:ßñÄðã¥½á<$KÝ¾×^ý¹¤ÐMètÌZ þÏcX= m­Éqâ%ãa°d×
ZÌA*¼L|àýw,ØnÑ&+"]ìÂÏ(/Ñÿ	
ü£#bÊî´[?Ñ'¼ É>L¶yÏwÔBTNÚÔ]÷V»v7	Ã_^çwhshÊ= N´¯ØõxJ Ø½ÊØi
Æ?èÇ"X¥¾ð§Z<0îA¶õXXËÒûÞÆ[=}õ
Ç5ÙUùLìÿÙ¦*LáôöÚ·éXö@,ØF¨JY¹(õßOû~÷LÒkjU @]%«Ì= .ý ½8¶ÉØúlqü5ðWÿë@ÌOöS¥¦q
D¸DX$Ðý-D¥®Ç0ëjÌ4F)%¥µ/kçj­E1Î¾È·Òr÷ë½CÔ-h&ðÅ:?¿;A?elB¢ë' õãwZwüI÷Ã&çêh<xYñÒÿÐ©=}>Á¸L°8u¥÷S'º(ND½ú2YYü÷4AYÓ»Y¥©ß°½xuæJS½c´pbiucb©Ç^­¤cÙ#¥û~X9éÓnI/óøæ!OcÇLëSqg¬7®úkê¬ù~ã+¶MEö£i>Ýh	4h6ª(¢¿+ûÒùYÉù³B<\ùèÜBO¢wUo³up	£x/¢ñaÊ¶nÿv>^èÃ2Oüª®o[ù?PN%Ã¿¥úýü0¦M§HÍ)¡ÈÊ>ueÞêJ<ø­RÐLº]ÆÝàãcï¢
ô_äéË*v;ªñ±Ú"é[= [^.]OÀ%·° 5lÁr6;À3<IÄLÄôÔÓö yùÐzßH·U´= ]| @CãÌ¬¤IåÀPÔZ²w²§dã*.42ÔQTR4ªÁ×WÔÓNâ&«À®(jâø(´r0Iíc_µ,ªñsÈ["Æ. ?­Bj7#êTÚKÎ8ÜT7HUØ,Û o= ªs®=}Y¿<<uXJHÕrü×£Öô9ÍAáªÃD¿Pq÷ÒwÕ03]ò5 Ø´Ôê²ü^pkÈÚÆjðôâñêzwÜè»sÿ|xX¿Ëµ÷ëÁ¬L´Î¤wàÇä­4x½(3:0ÂËU¤ûê÷{öáÀH®<QÙx¾ÇôèBÌÔ4´#mÞÕ­Û¤ òch¨d¬\¹æ)õªC>Ó*ed]§níö¸?lJóC^fwÅí¡§~ä<T@¸§ZTû[grÖptòÅîñO¼|WØ©æ=M,,ïx?^À7ÔúYPó@ì 75«JFhÜèMáTWeÆò=}3e¤xÇeú1Y«ùÑ½'$ÑuüDû±tJfþvHV	´ëê=}À¡~Ñ´kíå|W#¬ÊÙ¾=}ùß<Pà
V±aæA¡¯}ä#w×A¶´SxûëívÉàSXãë)êq9S9¼~ê'lÖPÂ2Ê±oàý¡±où ÂMç.ôÞ1os¯N°ò¼1£¢8Õu:+doOÈ°iÖê9LTüh®=}Êà22>¢ÿøIáê (xU_>÷À¾½ÏéÙ¹Â²é´ÄòJ4Nºo20ÎUkgNì%Ô&GSyf*ÃµàÓäÍ´rò#6Të½Ê= k½Oñt5ê;mÓÝ[¯g'N'v]dC²R­+*f¸ôw1´¶sµÿÉGnËGnâ·9DMÓË¶X@{¿'iÛ]T®ÐÕP+f= ë´¨nu»Àôï½ü(¦&ý[|çAbiD¬ÏÓSP¼5ù]×1Ì-Î©94ÓKÞÔ¡E0Uy2O,Ó/!sÛË4J#ï®Äd;´Ä·ÿsg=}]ØÊ¨èl'³x>×¾~^øë¿¬H¯¥gÁ'	ù±"hRSR5Í-ý°{.<l~Lí¢ý7ôgÊCâNùü
±ñy 
y¥_¿SXtRðNK{2î8RwãÕ9h¹=}ç5û½½o´kºÑECì¹jÜ Ã¼S eNô-¯³^dgR b²ÈÁuE×<®mù)xK6ó¬ ¼ÊÕÖô;hSÃü\ÖÕd|ÐÏiM ¼Â\5Ím|Ñcâ<Ü= Hx}d½IZ¤x,©Ù,M»Î¿öôù7È |ê»¦qðð¬.e»ËM%Pè:ÓÔ@Ïùûð ÎWååß¢îôIýQ<|ê ³SJþÝÛLõf¤ # ÓûúlT¥ÕöÎ0,£,, ÄüÌ+É!1üAÝû×¥nî>â å÷%{iæýÊ¬	ö²YP¤3ïÞ»hå·xµ'¿Å*)Ru´Î¼æ>ïQYõb/c2þßgY²?2pÎ1T¤0GEºTìAñº=}©Ò¢qý*æ!ÈÇýà^#XT¢ÊY<,SØ3]¶z_nPÈ³Õ= ÏG!V³µvx
~3IìüàS7ªC¿ÉQs¶Cò§0ô¶;kw*4Ñÿ,$Ê¶öòJEDÐ¸¶À%A¤èSüChò:Í±:¥$AÄ´I<"DfáÂ6=}Ãªy÷Ï¨h\ÖgûãJv2)½&=}Wj:ÅÅÝ÷x;þ©ÅÞïuM6ç2õ¨n6ËHãläþè©9þ©Å[þ©èHóG¿g{êvæPËÌlÅ·Ô(ìªÚ±à¤dM_¬àMoÇ^"K¬äáW}¼Ú­óøJC>H+Å°MN^v>gÔ,x¸(G}ÇË,v´(HSv«jX>l c»4Pê,=MêùaIºúÍaO ²É§w
Ì¯¤ ö<¢I^Âô±Yº¦m[cùÄvFõ7àzÐÞÒ±êqö¨cXgætÅ¨øù0JáVí@ÿ0K(uc.Õ2ÑUsé¯kô·ÎÒ¥©À|¢Eý¬v?>D±Oã®C×]tÇ³w¢Qk\SAÐuäã:¤ñ«NC±)ÍFÕ|¶ùJ:²½Á²#môàÆdô³AÇ '¯,4=}åJn­óncoý§oÿWz¸6>kx[Õ³ä'KØG-¥©u¥ÖjjÇd<ýÑ±Çó,ßILMOG ¥Ð^ñ¢[Ê5.y¯fQ¿µ~
 
ó¤s³*çè¹	 6	GOïù¦xpÈ5Ci¬à±¢Í=}H2?Õ¶CTö{
#C°%'E%¨óbGµÞ©fuGF	ò,´É	§kÀÝaáõ%!m¤'p/í2âgí·]­ã%¨BçôzÁÂ÷Éq%j]µÖUÅÍÁ!(k7%å·Q	wçü¬ú@gÃÈV*ÖIý¶ª6®oózE; ÒBæøéa|x0$ÐÈV:ÖQý.tÃ%!±ïªÈak{5svrñ;E{K§0Yfwdðªø^á:wà®ï±ï% ÷¿öÊ5ßÿá_íÖ®þùcfªCÅ¾iI½ÎßNßHgè·ú#³ZXrè´XJÜPe"aÅÓ¨çg®y(¾¤EÍÕÜdñüü¸?ÑÀ°_ýKqè¾£Mn£oH%8hôÎ¶x*Åñl::§2Î/OÎ<ßYÌ) ;Õ?ù÷ð¥¿r9T/Û!Òm4Jý^I è½ïÏ]2Ì=}òhD0&'9oñ'gâ«r~eb= ô]Gök\ÅPVîòç+¤5í?°í?êT9îÿý¾qYM¾ÿmrh*(5òBå¬!z1pF]èUßjYw=Mw)ð+w-þ*%&ðm*ö²3ÂéÏ¢¢¸©^vâÅµ?2§ôµ ×¼â2Ü2CL¥mTþÈ Àj©
çÄo¿>E-müíÎmF¼]RäÃ K·çÉ0à¿b÷çÎwªÏ'Æ©°¦äÊ¸%½á:¸E(Í7Ù¹ yåû§Ï
æqÀæ1½åæX-¬Ó-nÔ^×NZÐmö±£ ¤ìÇÀE-Ï­#õãÒìêéÇÞì2ãR¢ HãØñÿµ®ö¯X#;RV=Mµq àOÞØfàôJwM¡ ´ÜÎ5ç+êqdÑ^Ó-UGíS8&- £Y =}(£ÛÒQz¤²g<ñÔs Õs,õ±ªñÌ×[~+É= î	âfÛNÚEyÐ´ERrHÄV$q²seYFÊÒkqÍÙ·ÚÓå©dJ
oanÉkªoÑ=M÷$IIñDOl(ÐW?°+ÊÁ1ª?È½*øTEtÆoÞãû5@¸¹	¤î//b[»Â$9Ì+¦j ¬Y*Eo"·^Elor~ßµÉv+TN?Å&æÊp¬FRiaRëhçY²y©ä¦9öëRdò+Tú!³Õ>£hPÞ¼ÿëý×?pèý%êoEá^i \á²Ê^lël= 
ûygöjUÂÔ(1¯I°Ì1Èð*.ÉLPJ¼
7/M§,ú)â+è£ªá¾CLû^#Êù±¼rNÂ?ÑÚú@ÙºñEçº&¼àîKZ¾þ2aìjSzL	®¬)ó~ñdlB¯æÕÎÍ ¤]¤å>= ôS@¯j$½£QÉCYàÑuÝxÓKü¼¡ÔÉâÓ?^f[]m´@JÕ¡ÀÅg?:hÉìÊ#}"ßÃX.8<¹s]FÈ()×[ZI2-}LA0òÏÔöMæY3/q-ãþþúGareOR/&{X\?[òzÎÍÕéÌH°ã}Â:ûä«8æ= S°wîEjj»fLa,¤ý»R0õÈj÷a0ÖæXÍØ^epÿÏ?Gºåï#Zòl41bïA÷me§z	d¤+ 8|ük½¤ÀÝïÕ5ùe<kX´ìMÑë©
<$àrÑú­ ËP<âmNÊ¹ÒIí²ë7«_¹ýpvß÷c9JÐö?ÎÕ¯à%J¶Ç'ò)²ª¯+ÀÛêTUÄQÄ/^ùKQx(c½(ó¤X r¨NoïyW:Rj1©= ¶©Isg0ï¢þm	òÎ= gA¨0#Xµzù¾¶r6ÆC½KtÀûrAøÖw&4®¿	ôùüZú±|Àoy&â.V\KÃWÃ±Õ }×VÜ° Çé¶/¯zzªèÚÏmo´weRý»rÉX½íM2vDI#xÑ.ÓwÒjü?x@´oÅQ©bòMÄb¼Rä·Ä¿ìAQA,%p"Yô= þÓ¶+ý©cÁí·óN3NµK¯ibmg^ Çï,Wüy1ôís[ÌÂ4µZ;>@gÜdÓ=}8·¦TÍIøz½Ù)vñòiú;¹°#)kü.ÕËâWï¬òF·<ÊNHg7Y|µÜK¬/Jüð3QIÔ«¨f$rjÁ#ü·ªR%@ÆÓù¥P%ZrÂ+jã²¾TfW«.]º$oõÓ:ÝþãÕ]l ýÀ0£	ü°öÏ²Ñå ¨ìyìíée0Q^¶Åÿ^Fùg5¿íB¤	»ö
U²ÏBà­Y%´¦Î>¸Å4d|(7©kµm³Í@Yô÷u*" &jr ®xá¹¡>2Å~£ªwu¯sç¾v2@3@Ñ?þÇ7M±²ÿlsÊ9»^¾Õm2À'#R¥UJU÷Ù;/È]cÔPÚC\>*¦/¾Ã= 6rÇj´è8hÌeadMYyè¿]øÜhWÙ~Ó=M÷+ÞwGñÙ¡ £ê,¥ÝË|îâïuñvæ=MY{æ<øþLÍkÌ%"®uû24@Ï6#Ý³.¶j¼*zg·(«Ú;Ô»Âoôw±Ì¨6ÀMÉ¯cÇÍ®õ}ñÒGðu}ß¥öÛWD1ê@dEáÞe#ÁuMJf5\ýE­=MAL6ðóRç¤sI	gK4P¡ pº¨ñr#+'ñö8ýXJRh|É=}_õ
/Å\Á/³Iã=M¹N8÷æp«~ýÉB-jVáaíÔßÔ8/Ãª¡Å¥B<Öÿ¼ÕÜÇ¯=ME*ówófsYrûk¹Ñl7²HÛL$ÐòÐlùIwi¦7½ºÚbÔ;ÊÜÌÞÌ\Û§£êP[ûö(ÁøÃÙBJèÇ<Ä²­ÌÕIð\i×?¨Â¡HdSèÎ®fÝü²¥~Ì~¬8Ô¿E:IQj4¾§piz½êi=}·Îft=}3+Fdb@wñ­¡ÚÑ,Þº4ºZß·Q°¿·O¸JºOò/pÉ3¨¹sz×2f¦Y¶Ó´
ùó¦ºÔd}gÁá/ðDQEÂêä8|¾x¬£|{Djb»yª)DþDKtÉ¹¾H×3Ì~f§xæÑ¼*q*ñïP%xR3ð¥h;µÔ_,ò«Ö'FÄÚäYuÐ{$~Ä3Û¶ôT¯	VÜ-âòaÙ7føB$¦·/Ô-S:²v½ÄÛØ»ZÇsrÑAØ¹håßtA>i½#ß¸ªlÞ°æ*,¯F³p¯= aÍ3(ÿå-¹f¡&bÊkz¡ËæÿÀÿm¡z!>êÆf¯ÖP,p!6þfpõuÌ¸Ø¹ØK2¶ïAöF²ÄT|ZÓ¶Ä\ÌZôzHq¬ê"tBMA#UØ0eßjÁ½öOØ>%l Ná)ÖÏ=Mâ+$k }ÍÜÚr[í¹	ä²ë/ß
ÔPOþ³äàÑkñÆãËgòOî7Dú)LOÖ3FeÐDÖ!#Q¹5a,öÖ ßt>ä9)^ Ãì¥×Q¦Re!îb¹Ñ¶ãEnÈ;ñÄ¥Ì7DcàåpëÃâÚÞn>æøtK-©"W^fÇG©3Ö~ÉÄsÚ"«¬^?«Rgm¨ÿìÝ½.®NþâE!Á.EMù&B$* Ð2Ô@Þ3Ð»,ðDùaB±QxeLÅ3gIQF	­3Ó¹ÔîÌQ½<ìW|ÕE®ì¸hlf%ö>bñs:ÚK¯¸ÎsD×å§óMÔ#ÿóØKO$=MRÃíor:+!óòâHH!«ÊÖÞvo|sè®§ é¿íñ~~«*wâxÞt¨¥{và}åÝÑR4­_Hpà¶Pq§>µL,Ä¨=}ãökRVS´DòëwvÈ2cÒÉ3á±Qî1pG"= }²²%Q¡A	äÐ¼ÁàN?ëïR"k~qèë¨¼îj©p)tç0Ø¡þðdvìRC.²ulê;P(ÒZI&ªPþ8rÓðHr(gq*'ë¶õ)r	Ö+ØQØ&¬sºkÉÔÖ»hÆjéý!¯ µ.øgÖ+¯><Fë^ñÂLÏ>6{­SÄRÆ*[ÝM³?¶i9_AìÐù©"¡?_3(æ(A:Ò á(-ý°,ý©õ þbÝWª.¦C°íbuUgQ-Nèûè<l!A¸mþC=MGì]Áü[¸¬eÕê;Ýà@vñpáéÝ¯ uÚRÉûjôt^Æ ¬rT|NtiÈPqûxÓ!ºQ= Ð²»1eFÎÀ9TÎSÆtÎ­ÞÔïöë?öê=}c¨¡ü|+¯bç/ÞGÝ¡ä«çwZØñTlËøi¶X\>òÆÞCØ«ÛOêV¤ä¨ûër6Ò\¿/B×ÃN«Ö°­Ð×{èþKlÓk![øûK|ÊXt:;YÄTþFî(ß­½ª +¼RSD«¹Vúîú!÷¡Ôû¡3w]Ø{%q,§Ì Nv7¹Do¿HX·§¥vã°Ø§«Of0ìwÆ¯Ô2DâOvôOÎ3VgtÔ4SÞ7{©ÙCSc¨ÌlOf#>B	+©ªí??åM.íhâ=M-Y+9Ë= 3%«Õ°RµOö= Òã_rÖÅªS¹Ø¤Ò¨,¡Àle?¬à-ªö½ßíyPåHÑý¿T}· È~²?éùu»)£"_FSVËó³"· \úEúÂ8÷Fln3_AÍí¨Õ¯nÐiÄÐ<òÍ«×¤ÈÅt¨Ùç|tkMÌ¼áõà
GöÞ9"ÄØSWJ·ÒUæTñ;ë0ÔrpXk£êg7H¥wipy¼à8*a5=}ÙÀê6DoUVýQö0cÔFaüP¾Åã5hDå£Ýà}âì­Óýõoñø¬º ÂøôræË*ziÉ¨óÑ^<FÌä=}íRÆ¨wN©¯Õ»>NÄIÛÂ¡öqD=MU³5ÓAàÌWc wóÒ¦FÅ¢¬N±H­hLôÚèrÁäpÎÆï|¯V¨{*2KÍÊ¡ìGrÕI
rÕSµ5´½® }rëý|"kß,Ãê1ÖZµ§V³à|rÀRk\ÚÄ1k\¹óZ[4É÷wÎBÌ¦<LJz#2Ë~z¾ü¼°årmÜÕt[½_?M©~°÷Ê3!9ÙµîglâÖñÙÉåV¥ûøäÐë= ^Ô/dxk0±:ÿ·6|ÁöÃ¦¹ïY«%«j¬V»9mÐIÄ0«|P{=MÄÆS«¤D°RË°oX|3·%" ßÊáo.xp'øG§öÅ¢p	cWÎ êIæså³]ÆÑ](h©Î«Og(iþhD(_ì)êÉØpXrß'È×£·©I82= VDÅªÅÊ.Û.²ÙLô» u0aÄCÎèºY³PgFùTÐ$h6¡W
¿¤_¨~È °f\¹ªû¢S·ä­iÎo?éµéµß#Ücc¬½cpð= Æ^¨yx½ºåa¨±#*=MZ¹åg>øgé%jßÿâ¹öÞý~¸ëB¡ö¦MqCãWKBÅ}4øuîEî]}ÅAÊYëé¹óêºó$&øìÝÉî3ûm[g6¬<Lö^]5¹*÷~Èi:W= «²CLÓËÐyñY¾ú¤¡"FUiçM³i+z1¼Õ'es[(áíY¨ºßÆúßÆÊBcqîo¡=Mß}B÷%5D=M/àæE¶ Ñ¢­_­/®p42©ü6YJÿë²¢)h&¸çq2º$L6^ehêk¯ÏÉÂ0Qoé7!Q<¤|újd@+Ttöñ7©L¦u§â¹-o@N8Fà~!7D»k SH÷nÁLù_,­¹E=}=M¯Ögbþp<#±f»ÿ3îA{©ò¯Amk§°ïåõêñL¶é±ó 6¨X¢¸	ó¾·Ç®ÂvÅßRxÒQPÝKDÂyê×zM(ª£wê:L¿¬xoGð±Õ=MÁ
Ù>fE2@ÙLÆÏ³0fÏö¶ö¯j8ßcåsHýÇ£÷.DÊMôEU¹£ýWW¥@Bü<£Mt:ôP=}CG?RÿTÕm¹me*ìa¡,7gFÉçÃq¦0ç	3	 ¶óv0Øë³h©¶#Aë«¨yÚ´BÿP& D¤ÿPóÿPii|±2n8¸Tý= ¥yÒÓútæá·Q '¿?R
	7¸mM2|S2+ñ%û¨áD÷¶ Òî¦ä§N_-ð)oÅ6ço¥2Er!Ó
2õ*'ò_<{r!no}+âujèxgéÞóoëL­sóF´Ð2)¾+LûÃýØ´Þ¶´ ð= ¤ÙOîPUìR-Òøb,rÚ!kÈ²µ½}¿êç« ;ÐzW÷· ¡= ÑaÂ1W=Màh	0¸.¦[-Âi-úNd1¨(¯þ+?'Þ&DV%[øèycÇ?3* se=}ä^oùFÛ¨èæpp_&+ÿ°âä÷+2úîç´'7êÉðÄØ6kâ!­Ãò=M[+çrÒÕgÎsÎ¬¢4<V¿ÃQª4v@¨A|&IõO\AA\Â¬:&Ã8L½½G°"ÌUÌqÍ= óÿt]Ö8b2ë{Õ¨Ý!Ô8B·«â«®F¬¨ÄÍ§QÆKÐÅ&èæè_&ð©xL2®æÀõæºGï!taCE1ÍÌ1Í.¸±$ªÒ5ôac)[ÏÖ±g¬Úk{ëÙÛÀÊy®F 4(!=}jITqº8$ó,yTê¤¨<·©5¤Jl9µÀ1#­-#4D¥b=Mw¾yõ=}vÒë @ñ©'¡çF­HYögfQpÍ9ÎäÔzÿ¾é.	â5XOÊ®qÓ4_wÜ
\»Õúmq:õó&ßg^_Gÿ¹ä±¥w²RÒóEÆíâlë¨L¹õ|¶É41Ó.>ï5ÐN3sÊë4,7H"c´#u= ¸XÊ%«±|üü &5 ¾Êñ~éRåÙ¾Qøô]¡~ù»Øà¯= ëß !R1ïõÃ@9RV=}Àu[ÿ%Þ9ZRþ¾s¾[ÃÑpÈ¬6¦´Ãø´Ìï©>äÈMkM= $1[ÏUî¦½?W¼[OÚ×þd!ë¶æÀg8"×¢^wWû±äár<¨óÏ+k£ñÿzsm\´wm´E1óúîß}L\ö§ïcÅÚÑäò¨º¾WÏÿX©#wD~é2Yú|ê·Êî%!Þ b¨ßJÄ}_OFHãId''>ý+ªÿIõÝ5ö4#C{§úoaàËßBo÷ïÐ
¨Éh0;ê1Sð²ö= ÆºjûîF= ÿ1 Ù¬)EMÐì×@OÆ<ªº¤z¢1¡a|L[tîWW·Ho/õ"ðÙ¬jê+nR}ñ= Fè=M²¬Ùè1r	L¨¶'8h!7Ô¯ìê¿ïì×5¿ûU7ú<ýÎ½úÉÎvÃCh"6!4!ÊRM7RÓ¾é²v öPë«µOåñ¬¸¯ º+©u§Ew-ðØW.ÔH{7-ZÅº:
÷jBSì²2Xòæ¸³3=M+¸ñãîî3ÜpÛ4Z*½ô0Ofú´§wºX]ÈfSÿ1ê·MºXRw×_ØT4¬S±ÞSè
ú÷ÖSúhæz÷j~à08ÁIX8æ
OH¶âäI%Ë²¸£wï³<&K÷¡æúËä·	V*±¾Ó/L2:¾agf-Åd·¥±å1e¸ùAi^¸·ýý¶¯}Kæ©=M2¿?mK_a§r±Ýâ®ºéøÞáø%¸Q%2vÐf+Û!­Ñ;«þw UþøA)<?±´øðu^·ðñC©q»u¡éy³³»ê$&½¡¬R×¶ºZ+æýAB²ûmÓ¿[êG¿^y±ä²
2ô3F,ìd¾xþñ2B¡e¾'VãnÍ'Ô²LrÒ0­ZwQ$Ê½-ò¹yÕU0ìÆi{O¥ Ñ©ÉÆË2Gg8à¿À÷v%K2<R+§Åº:Óª
rúI[ÓØúðÑÞ= g×©z2ez,O
âB¬.îLm×±¤¾êØÕX)¯×í\.ú3É7ßç¨ôÅ½QT3ùãýzÙ>R°àÃ1%ÓØÝhÿí\tÔcÇÆî¾ ö£XðW¨ë±AY¦|ÎRâ<½Í¿-Ò~cO{K,¦§mçB°Äj HÀ8órãè=}6nß\ßàÈ+Ùqð­21QènÁñoÑì.p¨±ÛîðÊ¬a9-gUpüjâQ8zõÏs»Ä_=}pþ3=}ÚT2\ØLæX	¬ ð ôW1ÿ·ìîû6
~~IÌ.þ{?À7³³¨­¶¡	F#3­ªxedat\'EññzúIµåäxü4ëä¾Að±×â¹±{Øè¤üb¯ôVJ^º:â¸EúÅçZÆl¯}PXz&ñY5= <f-_d5·~Ç3Ú#ê¯éöGêzoç2Möè#ÏWíÓìÃS#jÅ=}^k=}ÁÉâáÆl$áÈ¯ïJº»ß¬Ñ4ÌúËÄo
Â({¹C
·@¬Â¾·Gþì¯%ù¯ÍcGì-vç´Dàwq¦Ø.ÝýÌ7O9A#¾àèË?ÕE.= 'óÙ09$ ?iÅNQ ÝoÓòùºà%eñÍÑ± 5I2ÏÎª ü«¿³ê ©ç7CÅM¦©{6 ´ù0lìkú9L51¨iÑðe+Ú3OFRì%¥À{T
~Õ®­{a/¨CY|TèÐ?5®_"5ÑÍBôõ½¢7øÅ¹õj*ñû*9\¡KG¹Ë=Mî®Ú9&[¾´_î¾TÓuVò3hB;}à9ñÏ>îýcbH°dó9k¬!Aêo%dFaoDf4êÇÉÞ¯È%â÷õ£Îë.= ¿fÝ©"Ùuh²ÆU¡2c0"më¤¤e¹Õ]º:Xõøh±Jóâ ªyÂ¬Ùî÷Õ=Mrµûº9ó"'4/AÙ]U(qù¢Yµ]é¼ÛÃ©
= {ë®A¹Rk¥['(y÷%16bJTJª÷+fprP+mÙã_ÞÍq·ÝÈ >C]8!*VýAÍQât¯çñ|$tbá3Ïµ2¸éâÒ444gQ~x÷¬ó¸¢¨"UT
¿:-Lü{$ÚÂ­"1Öohu\íÈÀÿÝ\évg¢l!8ª"±@¯û !Nª6ô±|VQÿ§ëoéWÓ½Ój¹ö1P >²öí@ÃüÚ_áHÓiÆ¦{®x{Z.@Ëö°ô°ðQqþM+@â/«2°.Sr
¨zTxûx<´¤¹AÃÇ´±@Ë6È¾Ê«ªÏýÔ%Ònä	F;;Sté	XqM,©?vÀïªìÉÐ)Ó_y PÔ]yØ1¤Ô10Døª(årMã=Mú£Ç,\ÕT2D*7R³}2~rª3ðfb%ïû	CÕv¾Âköv¨ÿÂ[-iQÔ7UÔµz*cvmÃÉú«>CB{ËÚ
»"vÍ¸|¦ã§÷H÷+v²zØdw5lQ9ÿli·p¸]ÅÏ ~å¹!ÏJýJ ÝÁ½ÃvnÊó{QÄ¬ô&ÿ= !ÄqÂ*)#¼m9dÙCýªË$N½³ËÛÊoBsàÒç,IV?À"ÎaKúÊW äÈÝÞTwì Ý£u°x!^[TNÀÐÃ¤yªHixR©ö¥#úæFÈ¢kw4\%ºó¯_q}é¥6hûÛ¾x*l»wÑÅl»W5ân:þ³÷[°:HÕÂg/H¯7´þ1DÓ¹¸4|#¹*I-²dw^Ì3 
êX|pÞz?åß¢Ás­ËVÅ)­,Ù®Pó- ôæ;ý!ù3[õ(Ìî·²@p¦% ó+6X¤zBs]¨á ÆÞ4=MÅÍpû¢âÌQd!VzwUQ¸= ®= = y Òc ë~å²;Eó·}õj2@ç)3÷W?%óf8=M@!Ü¹RQlÒr¯Ä+dÂFó7ÈïöºÌÉ/[§5Þ÷ä$=Mô4:}ôR5ìM¹G22¸¯çR¦ÛF²TÅÑ³!Ô¹ÅÑ{ðúS,u*èZHW7$û×à¸æ±Kõ^p½kÕvÐãõgkì|/ÿý!Ñ=}r]ÛÎ[¨¸?¬nMæ^÷»´DgF¡Tn"l½T0õK¶ïÆfPXµL!/4FÆjÖ(BêôUOI±6ð´Õ9HÀ'19teÈy¤R­£ûL¸H9 RNê¤Óñ4;<c@9X¬jHLê9²Õ+ÚÜâ´ü¡ÿzÚ0÷Ù0ù/DÁïæÛ	Ø­AÛ<#mÆ+Z÷fÇ±VþéÂýC÷tßW{Iô» hÃÃìetø¸=}!Í¹Dß®¼
?ï}[ÛaäKè.0¯à= ëj««¯½Àáùÿtêw²WÈ+¦_&Æ¥uÀ4¯RËFï¯Wýyuj§¯ö²q{7kþJQÅ°Eï¸;1¤ÎØ·&9¡g= ¼õhLëh¿OíOæ/+9 æuEG9
C¶Ðjþí«c.Py)©1^CØ¬£U7Íú.Æ¬ÀÜ ­e;ó3±¥(²n°ÌðiÎQ±NcdØMGúù=M´¢ ê2¸ïNsmÎt=}²Û½dÔÎ¤àW(ÒQ|Yí<[Û»yÚF54Ç*DS·/a@(Xî½4 Ë0P^.yQ¯KèØ= ÆYCëjeÚöÌg×9á/ú\w[×¡ý¼þã*B25¸-ºeÇ¨òsR=M-mÚ[ýÈùÿÅ_Úf­cÿJò=}Ôu.ë÷2¨]Âù'Ú+3JIB%Z"Ëµp4¬Î'±Ý¦ý¯µBb¢±­ä?ÄÑþ;³Ð>xVpë²èA!Jõp/©vàrÃ/uÖÞZ¦­Zi &ö²þÒ¯TÌ>Hxä(?ØÃWß×¾ÞDîý¬[æýîÌ+¡Oóï¿É â[1¹evnA@)t¡¦Þ5Ò(èî=}ÿ¬Æºþ$=}ãOÎ<i©Ñ¢H®®ë¥e=Mã1<é0£+ç²=MEi:Ýí¯Þq3y]Óì¨eÕ.p>¬8¨ÀïèM:a"9@.¥ôÙ¢¤¶\æJÿOÉDE£,¼Ý$#ÙÆ*G5>ò{ |ÆBÌz1xJªì ¨ë0B¬}iÕcÄÍ¾ Y¡I
ÕWÀ£ d¾üY5C²Íå+
û*®ÅJ{÷NYÕg¦ä[9Ögø%½nX
À^ËazoBY= °~BªQ¼{ìÌÜukL££Î*@ù¼eNÙH¶@}TJí®R2=MÒ§ýBÎýjh3n=Mû®_]B$@«é²ï ÁV> ëJ A>d1W³ry= b!ï²,È1~ Iô$#uð¾«ÙV.¶0Gb­vAÚGdmD¼ÿv8»Ü5'Úl9tñÿ±Yr¦<*©òïUr³õ¢U/?i¬TêüIm)r&×ìP5Ý;@ÒÒÂÓvíÕ#³HüóJl¼ã°n¬ï1fè.æç]ë%^VLË6ZslU¡À'¨Îvà9'j.gì?AqE|P5_MÃô'RZÝÃÍm5ùð£ëò£PXF<$ç8×ÊøG¨\JýVØ§èÕípÈëÞ¾êî³,:0G_*[Bp×]CÉ÷@ñf¯'Kû+(WÃ¨x«åòvyzóÁ¼ sO"q'K­ëº<ßÇg3ý	æ®-8+"®ü/²Î1"öíÐps¾ÈÓMeñ~°ohFfó~Í-d!b¿c´Ö×G\rrÝU3¢8®)&óLXb_[×@ïo]15ÍÊ ®ÇøS7èÿVq&tøæìQ-Âîx[ öoü~÷¾NXx:Q£Þr¸¾Äû ¨D8AFâ|ø Î5¶o
"G¹É$ÿ%0GH#AjN#/û
ðíQÙAÁ¨!øN56~Ûá"
7Ê^ÀÅû)HCV®×Â"ðÂ¶è¨ÊÏGVzI,R=M$j <&öôÍFº¬xîâ*´7öpZ®.X¹û"=M/³lº4ç¯µ9å±Ã_unH6ßðVèÁ2·:EÑMÔ/HÄj^¡]ÒãðöRê369åJG-[ÛÎm|¥p,Á.0ëexì±åÙÔ»qT?­',¾ã( ês+{çÌàö,Új·?< !kÏ^,3øÐ¿ñ0êz£1= *­-= R±­~~ãK>²- B~~.çêi# e®ù)EIö&ÙbÓö_ãk7¹ìÊixBy8
=Ma}O1êiêoízãk3ðÓõoãÔÉ®É®xc¤r7VâfBB;#+0Póifâ%¨ÆúcHõ4q1J%	»ÊÑT½ÁZZ9üo|¶).
¡£kc¯8t³n¯I0wáÅ8B7QÛþ§°Çî	Ûå Âð=}ê|}0°ÄáJ^GÍ3$®ËòIbuVùçêZ~Êïóm±_{úó­ÝAhÈIw@9Øu %L1Àõð!ãkæ¦*¿Lün¦Ita%tî:Â±)«cVÃaå"Q3g$,= ÿáïÅ°¤ñ
dáÿ¶©ekÅíÉm¹¢x\kÛñÛÒ¬°ü½ÃQø = ã³w;±noÐR«³2(¦ÁBéÛý05Ó/BÃHµT60F/*°t6Ã·òG÷
´¯P\¨O= tgÍ=}ÈKòÁ"ôñ3G¬ß¤/®,væÞ1åv%ÌÇ¬Çå©;åIT½¤þ= °múçÛì¢äk*.MB!94XîÌÓ·ý»H±Þèÿ9#!ôÌ±)}¡ÔÏÄÊoTëQCÑ¹.f#Âe'ÇTG1.îò´.Ø¯ñ..úÒëjçGäÇëj÷l8$$i#:d0$rÓ#õcÙ?yÜÑöÕo6"¦HÌÊû#ª¡Çe$#þ{R±HZò¬·².äZ¢G^»Ã¦.¸%¦çóa¥Q<<A¡xªEâ¤GßýÜ¿¦^Ö¶¤Ro\¸¦ÌÁCMÀi{Ü
MÊ«1¶Æ)ûÑahu3Þófi(T§²ÿ4VtÖªÀü3xÄÒÆÞà}mñãOi¦= ûêkÂ¼´Opné
DÉ¤Óö"°È÷ÓsxÜi\õaFûÛdP£daDÚ®Çæ­Îî#®Î!¾É'** ZóK£­ÚíË6÷º¤K[ËÚìÙqTµXÇ¿sî_³°é1°¶RÊu;(Úõ«´ísá¦á·Èí)= §F×¢;J5>
xD´ÆJ}WàÇµ= ÞYµ^¤\DbüÜûßøCLë_eúz¶@3üEø±,cAò«®5¦³4ëÇ¥òJ8[ùù9©zú^7Â3³ÇÈ¼q4+ÖÂØ¼Á%Ðç´PíCóÖÃfK\·=};ÂÌ´ÑXÙãsqÜÌ=}+bàÝ[£ÇÔû@ÆÙ¿î°|ÕcöFÆ´ºâPGªe·é¸×r miÒÈJ»J¸á¦Ø÷ÊÛgK¾ß9Óv­£'1îÖs{ÜÇTêiIVGÿX½tr/1üßÖºV@îX£ÕbÏÎgà²LÒ#Xäúµ@Î,ÙÕ¬ÜNeûîÃhËÈÕ%[mÎñ9pÒ»}L_ºå©éþÑo7]!«º¤vÙlÏÛÚ×ÙlØªxåìØ?Þß9²°Tß¡´V©¤í.#;¤UûñVts®ÿ®×Y,êÊ@DC~>­³È»Srá£·iÁÙWG¬¯Î¬iT§Wä
õA$ê¡Ó/£Ô¯¤|J/¢§üF.= S·à*Ë¼ø|W=}s®8+É0sq¯Ð¿É#éÞSnF
w4XÒÝïéfIKp®ÑP½%&éìñ2BNdc6ü=}wM²ø=MZà
= En£9ýUÎáäõUç©[Ò\h9)lx@ÏÙi)·EÒ²ÒWÂTÕUäc6ZeÄ&zùf½b6 0ù"z@Àþo¼«é»?Ü*= Î8VE#Ü{zP#ë¡¨W2ø²çÏxNzlñm»ç:<=}nÒøë\Ð¡Öù¤qèÛÝ5¼÷5µd·Þ>ÅîèÛfdS>8| 	-ñy\ékôÕFµàÈì Î;ÕÚX'+ö<cÀ"ý¶Ó.Î>'SÔû"ÒàR9¤â5üË7>©eCÄØ/M§¶Êôêl1Ðã>yÈÎqÐ¬Ü(Ó;×À0î®ÏæðËp>ÆüS´\Õ®5ãký=MuWé·â$7ÉJ²ÌÒÛØðÊÄwS]»«	hgãÁüw&Ú¨{êCPN0b_ñN­'©Ð*ÝCÖB K%ÌÈc¹6»rØW´¢{p÷U¬bæ(ÿËªÌéO.ÛÏ/jmøÜK8&ñ²,á$p©öZ´!$ôÈJýÐ*ñÇ%ö¸5cTC=}Ç1kcxé=}:ÝÙÍØÌ@Èd,Mú3ZÞHÀ_$dØô¡ÚÇv=}Ò#tåv¸{#zi(ÕGÝrò
ßÍÊ¤Àô[Å°J¡Q7JòA:ÕL ¢Ç°Ù~<fÖ¶ùøñÀARS×;Ê#í@ý¦gÞÃæ= S¼M/6.u ?\ebÈÄ¢Gõp:£ôÑ§	áâhßIGâ»¢>qM_.=M'®rcä^_´£vWéö!53Ó¦Y©uVÏb¬
6c_ b>«N?Î/@²:µ= ÁNý([Âö¦W^æ ÖD©Ô·À,Ð~÷wþÖ¦>üæ·7¡0pÞ´MÝ<Z
ýÃ3"éWTîEÀÇ¡"zÉÕ¾U­º+	Í­UWA=Mé|ü2þÚ®F\ñn{T2(Ôd÷¡?tÏíÛKQ£KW4£Q78ÊBG{ÒÏ  þF·Í¾RLÍ¡(ÆlÇ¡òä:¦$ R_8ZJª39ºWN2"oHÆÞ. uÇ¢Q³ R¤Fø:(<Ð±T'Õ²÷,c&ºI÷äæ6jWSGñ±[tn¬­rCÖWGëÖgo§¡õÇ>YÁYöËUE-ÆÒ3ÿöÖ´Ou=} ¡åb=M,ão×9Mð×ß*ÒD°3\9 Ç¬Æ!L­Üú%°=MVFÛa+QAL¦Ëò¨PrL0@ÍÀÌ¯]2;q:z³&´2ñÈ±= áeBXMúÛìÛ¿ÑUÐ%}øªV´¦
¥£¬ûädg¦£:ØQÖl#
ù¼Ô$$h:Õªç»6ËWö<x¯Yl°þø@ç/Úá.HýE ,NÎ;wK¸XÓ)ó#=}"Ä?gÞn¥²ü_ëàéÌ¯#ò±ùõííï¥ØDéNå.@4þ_}ÿBäýDöóÔµ= ã4ÂÏ÷¾gªý gV&.Ô= o3Ô(e1táê½îmÿµ´è= ]qT]bFÉb?Ü£
5ÎàÍyMCü?½Ïµ]«¤Æi¡ÖQºkÒÅS´í'-©~®;_ÌÙª Ûñ<dméÊ±õ[ËVÏIR$&ÎºËW¢³Ç^åÖ	h2PÙïóBlÑ÷ÕähÀT¾³bzÊ×bÀ]°-¢üÓ,ÿQ2%k){ç*¸Ksêr²êrÒøXc§ÇëJßÝÞJ4³8Ûî®mÎèäûS>gÔù7á}{,§dgµh´d}xã³Bm1t]?tS8m¬ë}ÅWíb'®)±vúLùBúÅÖ¼2¥ô³²bÝ÷Ob^ LEp9ý%>{mÀ¬Óx÷  Ku?Ä¿gÍ-1îm(Pbôï{¸»e"ü>:.¸iµ¦õöä³×;èÔÚþ Ô´1c	R:p¹Lz ÎÙF}ÈÒN0¶DÿÀH#/)¢¢¢08ñ­= ÕQM=}Çò.ôÜh\>4ÛfÏ<£Ï<í¢:æ nóâýÿêPÝ\}áñã ëë6ðY+ÝE_mKK¶ÈtÛùã^ð±ç3uÀ-íTd:e¹ÂQÒr½#îÃ|ÃaîÎØäu
éÏOÖ=};	?]Sø¹­= «\Ù»b	[¹¦»K~²6lY:.,3Ú&BnAvªÕìYúö@5Y~a$6s}ç°IS±é#.XÐnÇÒÒ%Ùñ ÄßæÎªÍç¼«= ÕÃÕx£¼	ÙÎÔ?Ù:j{_Û.
(þbà[UÎ©Lõ.¹c{ÔË
t­ÝþøýI÷]Éïàl,ºù p¬£¤eï³ 'uÇéÜ_ ÒL ¦b;;ëó¢ÿ!cØ[wLÀèý)ç³á¤âv<å6}qbNãû]dûU÷îÕÙ§EÞ½ë«é8|jÃ÷ú£/ÒÜ÷=}8dë[po8"éÃe/F&ÿðL¨ägâF<¸CRåGRÓBáÜ÷Ò×ú:z¿Ý}Õ[ÝVÆäæ)ìÍdjKC[YÝ|ä¾gü^ÂËð_º¾/8nd·èÙ?´¦1AêISê0ÊÝ²Ø &Dµ ÇÙfÙØHfïÍ£Ðå¤F)ùô8ýuWo	¤r#åþbÊôz2ã_¢-(ÑDá+KÂ³ð I\Í|%ò©t_ÏNý!¾èä>¢h¢t¶¦©,Í@¿Xgz»Í.¥ G[u©E 3Ý+kðF^Õ³ 9áÄóg:Õ½]x·t¼ÁAdJHÄ= El ô§mç>¸EK ´îÖã¹¥µÊùøÊÙjSSU:¯êá\Àl<©¬kOÆ©ÖÌOPNb£U¦_Á¹O÷\úûg½²hóÔÝ°¼£|ñéÇ*Ì[âgõ OXe®SpÊ³GGôäÀYiKºÒo«b ¸@ÕðrL?¾L¿Äúi/ïq»öh©Êá;Â«ZÆxÿÎ@crÐÿCYÜ^¾âËÀ¥¶BÞ¨B!0z<ðT7Ìþ7ºdÎB¬[Ý,õùNJäû>õjÛ¹SÁng5·×qn3:ÙZå?ÛWÅé _*M'ï¹X>ß~åyõ×LÃ KÃ¼@f¾eêCLuÄéGKé¯±_6åtöçWþ_©í¶i¨ÕeñC-ýº_=}ôpyçèAÞ	FdÀr æ¹ß·Ãï]Ê
lzLwòpÝ.´-¦§aEë3Áag°ÄÉnà¾=MSÄ Þ
Í´Ö«·¿¢I1DÖØqÙF®.Û:,¸¿G[¬¸µb¡%iÃ;º°}Âx]Ö­þ1ù¦+8Æ©ÿíü¯°ïS£_à«Po¹×+á¡d¡°·Å3GbC3EÄVJÐq-e¬ôi*(G=}§z»=}Rxa%CaÑLª¼ÿÍ¹Îñ@yq1HuM"¨Ha+C©§_W¢%6P<¡öpNWQ4ÎP ìü/ÃëÚ¹v/C;{À´²g5©M@ZÏÆzQNUZÐÖ[{&ÈVÑVCÚgP{@-eq¨WO>Áì2r!ßÿþ·­¤¸(BáÓðy<Þøím'RÔFkB©zs¬ê¹¦Åed[o2¬)Ð=}U³ÊYmâ=}²hß, ,É!P0¥::ïùLo|%UË»¥º÷ c¢ñâÙÒ.ZøFÖz|¼Úî0©Ctñó¸¼]<dýÌ;6 qàÔãPÀZÒ^É¤'ÝÀ²×¡TaÀ.n©yN.·ú
.÷ï÷ìÅ}$A±zÙ=Mhâ¶ÔRVÅâùF²X(RÖÈa8ËùoýyDÏê;íÿ9¢÷ý/àÙNÙ¶~æÐç4Iïh,©êîÄb¥6wf¼«|T)ëÙqX=}¡JÙÀ_5«µ/±;
'b,qR§±BNwfªÍÔ»fûNÃ@¡o!|yi£Ábpbn²qéÃ´O½ÿ.kx1o1R+Y¢³û¿?§_~îQöqxºËøâÓ'j$J1F]B¨gýØÙ{s¼cµO{2Qt¸äÑgJ>¸Í«X·5~jò5þaëòÀÐ|Òc/¸,Ðzt|s¼PÏØñÙÐØ¤À	ÎÝkúa2qG¥Ô-dêÍw,:ÅVÊyJ5 ³¹£¦h]Ýß«çM"k³ñXb¶2ç6~mòç6~mÒñ{ó
÷êT×B³WÄqøL¨ÓËÛj_{§ÄQÖëÝIc¢Bù¦YÛA7Ä\ÙË¶§¨<ÓÏÔØ)ªN;èPt[â°BËÏ\0?O¤RG
<ñ}©«êÕ&K1£­CäE¼nÀ6ã=}tü½ìó6kùuåÜùSOD5_(æ-ñ­¡hT¤AåB)zãÅÊUð·ÌòO,ÆxÃXÓÜJa^·;)ff	ýä«ÃóÏey±w¡ÉEVêÓ:Ó^ÈWæQ;ñ
]m?W¬Ú$l@ý E|¦Àýèíñî= ûúÙ
¹îKù¯dÃÿQ±ïøír©õr{]fÿ"éd:vìÇé¤Âæ|ßÖL)èRò$+	|ïþs-*®fÄY'nß%Z÷À¨ðg;ãÖÐKBÝBÓ(4årq¸°¡°·¥ºk¤Pí¨0ÃýC²gÄ-JV=}Zp zWOI\Â\ÞvñE-bf¼reI'9:kòÎ¥
×f,Ùü¬¢õ¡õ¥Ì/ÿ= %oÄ¯T@ÊOÄ¿?~bD©DÀÀYÆÃßÁ¦¬5ÞÆ¦û¡'iâ¶óhbwlÉsÿ¾S]\Ó+cBk.úL®OzR4­t/ÝÒÚ°:NDNVÅ_è  ?®¿ ºðE295ÿô ·$4zÅpæ×Ý= î8Z>|¡§·Bd=MþÁw³Èj)1µRyG¼1»·;Ã 9ihB¡KÊî[¼9Óåùä@ú¡@ö¡@¤ÝäõØâë\Nx·§ëÇj Ø2'Ô5w
«<ÓkwÍÂ9mTÂ¬Dp KðÍÄ FÓ¥RÁxS7Ög£Ùim²y¢°¬Ú|öw¿ýö?¦]HHv| =M%CÄÖ9%;¶Âd/[Å¨ìèæôóè5Úã= «ÁâÇìGGzjaÊY2ûlñ±'}mUF= y[ñËt³gRû¿¯õ¿%·¡ Æþ!ú,ý«[ocÑ¶üÏ¶tnz£Ûy×­sïÞ» ã!Z,Ø&#7JÅHèæC~ð^Éf.õbIZOß«[¢³õªØYbo39RëNbðzÊÔYýéí¹%zç&
C¿cq@%8d|=}éj4êº++Z§µ¦°Pò®²·OÁTp¦v{¬øESpeùLùêeJ=Më¿¸$>Ò{¢ûpYBaÐq¬1ç½Ø{«È[ms«LåÄR u@ õ\¢-½òK¼)ùS³h\øpâI(,În¯36ÂvØËµøä0Kà!9|åuü{{êÆQ¢Æ¾ÇÂ	,6¢Ù÷MúÉ¹L÷ÇÑh|Hªh? ÑWw3ÜôxN³¹!>±À[¨ÅrÊÈ G·ìÙ´]T|aMð¤'/»V"ÍWïÂ{Y>Wå_¿e= ¾Òí¸6õ¢KcH}öfåá·'À]ý¿CU%0õJ²äÊOõrF|'þqIU@ÃK»%9ÿà;ÒÍ.¨Ê¯9M¡[ÂÄæOK«^¾áAÖË¨ÙOØ]|4¬RÖH­æµ@ÏxÁÂ(L*P¿«(¥Ó|ûÁlVíØNÄø¹bsH=}}{úuÍnÁÄîÉs2¾bE*«1íï\¹+¹+Éð0= O~åMx$µNîÔ\óýú;É¡?µ"+áçV}B¥ 6\ßEî
hu'_/¦ß§:Øó¼\ä´b{
BéyuS)[Q­1ÔÛRåË¹9Ë¯xl9rk6Fq;¤¬ ¢²ß¤òj,[°,­ØÄàór9ÕãÁ¬º²õØóÁ²ù¹J;HÖ=}ò¼æ@è²\×ê³C32³g¤NOÓxý/«Ý²·¤RÊð<ØÕR<QEkpÂ+dªïbÝyM¿8V©wøxÌmf>UMÎ@&pj8g³qL.£Iº&é"DìtèÌTè¤Q2oêRÂÃÙìþ¾$TÚ5bãóýíf)_{mÝ«hørï»9ØèY^Í­« 3í8+ô.L°9°%¡ÖºÆ4<EDÂR°­ÔºÛ2 $oe©ÒÝ%UH¦Æ¨~Ô3(Ì:¡Ýo01hnÒ.ÿá¡ìô¥KþÏ[@fÃfÇÝ»ÏïRID( ¾BT,èÛ8°ºAÄÕvdÑè­Oqø±lPIVÕL ßWà¶:­rÐD{RÑ¥fO¾0ÇÉÑ±¶RñªWÞRH!ÌG®û~/è/_séë·é ×)Ä*XÙ_Zw**øZÝ4ô´ÀºÄ:ñ· © IDª<ÑXHJÛÌgÁñ= * HáHh.Ì 9,û!Ä|0¿BãÅÈJj"ê.]q°f¥»ô±!pr=} @+#³ÒÀ*ù¼¡!^JhÇo÷ÉîCj3¯êF+)¯#ì³´}ê®ýJSCAÝã<%[ÈÃ#gôk¼ä´eQ}¿¾Ä¢5o=M4¥!¯ Â©-±cçOøEwö<{NU^ï¶ZÇÇAÈME§¹µiò-8cÛë]n²Àr2ÚÖhp@d?'Ù¿ºÄÃÍíSåå  ¥q@= À28¼9R¥~ozÌÿOiò´¦kÍâç¯ª·ù%|#¸
ôqþÌN/ÀG®¨xfê68»ç¸££Ü6"p×é²½<1YNö yMy^eÔ0Ì2?]8£ÒðoÿÞ)üZ¡36¶íÁúÌi§ÂwkÎ¹¡i¡ðÕåøAGË<Ù¹%áíjy DÇ?"ò»JòmóK>Ê×á'áB]iéuLîD#¯áú:#«^Ó°¼.i= uÐÑøº©>=MFª~/zÉéIÒ*RL÷V8·PWÌØÙ"ðúyÃ´óXÊ½'5OÃÃ"!/OmNPÖJ§äÉ~héÉÐU:¡U,ö[¨¡KÔÿ|º?²	2b¹f¹>­[É¯Í×Tã¶r¢vô./Èt,ðì³±Q®^¾YeF/¨Wz	r%T= çDª= mxZâ¥®ê¾bQùÞð/ÿÍ¥ú'*;Ý+1Zq·£,4æ:¬YÁhµÀ3o¨qU¯4©ªO= Doñ:âÂmá®5=}÷*¥°HBÁé|XÒLÎ¡ÐÄ|Ô~þXi^ð<ÏÐÔ-ªz_ºóRp@ånOf´Jç2Ó³;"~ÌmJ{q3aLÍ
ÖC¸>g&+nÁÏ³Ì-²Wù[e*åTÂ.³7aÐ[HQY<íXY	»~HÿoÖ5ÏxfC¨
yy\
ü1,n,BÑøjjO«cR´³à6E8òJQÙÈñ°Qð7Z6([äòa±¼cHÆß+RÿºTÅxAþÏ:6aU%ó\ÐV5Ò>¾p÷áÖØGªì§|F+62÷A¶ÊÙÁÚDó§çj²÷5nÓ­G&kóLrê:8¯=MÕ
à^Ç@©zç}IªR20Ø´É1òud%~âï¯#ÎÞ~:;ø1)¸Ì²~gñòÛ÷ÑgUÒOéD÷.}÷f´f·-]9.¸3Ç;ö*p-§?g8XfúÆòtmIßwo<²X)
)ªß=M7M6©Ahr.-^ý#½ìvö^hL îJ¦-C×»JÁtðXA¶løV$o6JÑ
%~8tE"í_+<Q­·6j?Þ>þ8/
»lmh$´DÎ¸Wm®¨R
=MÑC[#ªfQèìÛ"÷À}êºµöL@§G¥ÔÝÃ	r,¡µ*å¤DA÷"-âÛ?»>Â= ôÞñ½ ØyZé³ô= ?±ñ4;þÝ»xc¸B/ãNÜ@ï¢rCKµû->¿N%¢eÃáÆR¹è	®"=}ì±í	 ûòÈv]Ã<LöÙ?l3å?ÅHÄævdk}æpÍø£¡¬1îtiÆ¶G?ðp.¸mQw§nEñ®Sö¾(= ÏÒÀ¢=}Côs*üñÏ-:F½iïhêá ¿Ød¶Üñ*yágÈ×Ó$åâkNß[Eõ.a*2îç7 à÷;ÒèäÂ4tjò×Q*vq4®0¯®=}~SCÇ¤2JvÃ7³ó,¼ë MKkÇ2Ø÷)=}1:º¥I61pÙòoµ o_7c"3ïè8Î&Ò+g¸?"Å©Ú9ÏzXÌP¦sÆÚ¬µÑásOî/ûk*Ø:W¼æí½-<OúÃBôNþ.DWÄ{ØY®|!32¿­Vù¸Ø;î´äFz>vàé<¶,è=Mp£HA&ysf4¶VÐóo-¼NÎaSÅs	¼gÄæá³AÏ©ºõìÎi«¼[Ä­¯ Òàz4èôhþÜt3MôÒ±¹Ôg´Ø>ÓßÊÞÃÉþ¿ÒÅñA¼J©?h*õgÂGBO. t6N&ÙG}bÎ@î}>r:è÷= É:HËlEúµ®Gµ_[ö­7N=M3ù³gà7;©l®«Éü÷LDÔÁt)»º·ÇTùªõ·QúM?Èr%µ§}2íéç#£àÚ©È²F	LrbÚ>¿«5Aù¨Ûò-Ãé>2Dí+¥gMz#7$7ÊÂûõÙ­Ýð­WD¯Hy6,Þ¸ÙØîgÒRYi7÷æFF»eÊkîíËÿ*Jj¶øÞ~î"2Òä:»}9·±|2 rÁc­V7GwÚ¼~¢ùYyZ
HÌ
&= Szö;¨a÷	^æÙ	zó}sRN³~FôZÅ-!ðnãÃÓÞ8NFné-1¯wÂbÜ^
¹±öbÇ°¿þÍ.áÛWMÀm´Ehå?®^ñ=MÁCQ»²Öz|pIªÙïÆÙo¦*(¡¦Où6®	ðè3jrJ~$¼³	òÊ¨|J®.ÈJRÓ¶¦¶;ÊV= ÎáNyØ&= >[;9T/ñS'ê¶È£(B2¸W÷LZü³é}ì¶ÖdÂ´= r5§údi59=Msf§ùfÿpÉ	= «ÉÄTwì[ êÝ¨µ@Å^6aw!Ééae)ë ú(eX1*¦6$è= ýW_Ùjá ,v%ñðÍcO)n=}Ë Aá(oÓÝªë'®äÉz¬QËPT­ yk+«VÄ¢v°vhòDDý«e«Å{\q{ZÌvD«X®ªX°ºXóÅ6Í{HÅ£XÄ×XËÃR»kDN7,JÉ¿ö35ÓâÜÌ2Ò$Ò¼õrçvi]æfº7ßèU:,ä-ÿ ãºjìk<æ¦Z¥*¥yì¶ºa©ØmbAxì¶®aüæ~hþæ¶¾ þèAæ¶Ê ÃwmHY%»a9Ä ×*¥Ò -HêîÊ¦Æ^ÁøL»%ø0RGÀØ	ÊÃ.¥¤k»\ÃhCsd­}«	¢9,é²ñ´øOÚ+HòMüÂªÜå»øÐljÓÍXQµÐ|2­­Çh yHÉø¸Êh±9Î'ØGå!ìøR³Î>:ñÐëüó7©B[®Ãësõ$ð­ËT7ÒV°£0Dl qKë_O½ î4YU3:8)ïôýUMQmÝ½óÆ"¬Ê;I¾äÍÂ3M?ïÌtøA§» RøÑ*«bÃÍru¬ÙÎÙôû3.Çêù6>+¦¶áÂ½Ög4áIKIÄN!wH?Õ#ÒHþ8µ)HW ß)cq= þø¨ü'j%ÝfúOÅ÷sÆº1(axÃZ	;÷ÂcÑÃïàÜ%$¥ÒFê¦àû·Çi~ï#¶ó¢cáØ^Ì÷ócÖ7.13ãpñ}ÄcÇ^¥hª+µÅiÈ=}RÓr;~¦K ìO´'¬ÜÅK'Y(â|.¶¾]à.N9Ñt½Ìì)½V -eÆ:ü³×µ0±W5³à²n*
þp,ÌVó¹¨0,.%ú$²%Odð= Vü²ê^&ü~bèÀN½ JrÒMbíø¢=M×÷.þÛ3îìãLô:ë¹épõ	9@µF0Þõ×	9úÍù:|ÑÈ¯9ÞG ¹Ñ%QJ·³Ù¤é8¡ð6ÍR*Õ.xOWó·­KWÏ¦¾*ºfç8°ðk¹oa¥ÝÇ S¹%¾õèëÈ_@ôú4á\%5¥º¾2+Àb×:æÂaöd=}ï?:-Î4²Mc]?¼Rdñy(gY°*qñ*ôsEÀsBwåG:¦×/p?Fx<ÕEv= º¦À¾V\0èl~q¥³u= ÒF¾îÿËm}ãTßÆÞ§ ´¾Ø¥gli£)ÁäSÒ×HàJi=}ÑÃ
;Ü]xÆ ÷¹pÈÉØ.; L\v+A¾¦ûì!¤×­¤O´ú»å®>1ó&
ðê¾§ÿD]·þûÔm¦XrE¹ ÿm=}2:ÊûOuËjÉD%'gqzóD3Æè&'=}ð¶dA k2N~ÈÏÄç+#9TU1sðÝ¦AUÁTDW0vS°¨-XgÇoq®ñ Zæ!:~óÄe"ç×ç0 ³Cé.ÐF§*ÊëÆÞGfËÔc[,$Í¶ã9äªÖ khc ÙrÄÀ#Éî2§Î4ÎúÍ/LÝgÄ¾èz§Ò<<I¤Ô µëÂÕë¬ôô¢TÝ÷s[ýh0º@ÞPõËç¨!:ä¹ÆUÈìQÎ%±#ûd@ô¤ÐRÝÕñû=}pYW­ý\BÃì¬î³ ºóDÏ4=MiÍûÈUý?ºÐR´_{µªX¥Ñ- ¢H©-Ê=}dÈÎK©ò«Þ	ÿ·K,Å6¡À¡@òGÜn¹ÆS.]
QÌ-9ÆÿTâû²ÍtèGü>èT°²7EÍwÎ@a>Zä»p«>äPõ[ÙÒ¶Ú'Êºö0Çxqò®J94=MMiÃ\£mïÀ&§nIø§nIüsMT\r9+È×S$Åê%Ñìô'sªG4aú°rÉk´%×Vy¯¸)x$Ú_¨y°,ÃæÀGgÏ"'~ôzË'Zàº_ÔMÁ<¼.ç;¥A¼=}ÈLTQ®uÒL0y·ï³@?:uÍ^Ó= bÝþékttå"VaJ÷	=MepÕkº^<Az_­îÒ$a<ÁCqY³(1Ávy½¯CBÇoI&
H}§1hFãCoÍþþ
 7¥äJa&aï÷>÷¾#/_.è>0 I¦0":xÁÒBÿî
aÊ;ÅÀj4F>Y¾ºÉi¤>Ê{7ÀíëÑÓ±Ó=}F³Y= ±HÙãærN\1EI=}²]òÐMÍÀô:$%HyR­4uR°Ñ_"¤ÿâ¤77_«å2Òeáí¤îA ¤"d×¾ã®/Su0¾µ"©ãhWÒÔÓaèH ^y²g	.á¥ê¯3©¸E"ÞÒ¥lM¬}Øü'Aõ«§J=M:1;£òòJãÿEë¬-N~p§ô!øEy±Ù@þ²§à.^êï[d¨oÎ×»iQ¿­µOµ@B)³0 úlº_#þf{j|>0õÎðÖDYSi3ûYL}ýn®ÞTW´BO]ÝÑ.¬ýÚýÝä|JYîYø$= ~gC:¤ß¬í>ó»«¥L¡¼GÖÀeÞe±= ö2ä	õ²±Ãy[ÝÀ}ÑwÙóPzèCÂ.<©RÙ÷sbw¹!^°fybÙ&Àöy¨ì»ñ¢¿zr+*óË< hO^¼K¥v)|ÈQ&CFh._Sìè®ÑïJ¹Ó@GWÉêVAÃ!3´Ôý'V°É= sì÷¢³é $JtB°1æ.Ê@$Öù-±Q£bÿüFÈ±ùxë£(MÿR®^ íâÜ^ðÌü»äEu{­2.%üÚe=Mb§i¡k¯yO	©YÐy#Óï°Êj´ e¤õ°ªÒÛÿÇæHfOÛgN¸§¥<ªò;+J°¨V½Pâ¡ÁIZetE
Wå£Ñ$V9#ÛïGÑ]Q $3Im@ØþxUnã
xô²añ¦ýû-leýð¨Î,$lÕ°8(I­i$å  V¤stÝ	<"kæ£¸ä1 .N:{ÇÇ¡(Þ7K½üååAú+¸G3ç6-AJÐAj(ÉDÄÊBhnµc±wð­ÿrð$§ä¿¥ãôq#«ú¨}Â}ÅòïÏÜþ2b0WâLâÒÁ6Vâ ÀVÙ #_tà¶¾ìQn{Ç±^a%EÞ ² Íés"M÷E=MïË$>ZR·bö/\Cwkó/Qùn'OwÍÚå×KgçÀ!ã8B}òÎ>ÆPÄ¼B=M3ÄÚ5®ZÊ»&PîÇbç©S!ëV$Ò¤ç	ßÅãólÌWßhÑÍÞq(Ýq_ÚkÂÂÍªÿøiK0c«=M6g?I4%êÁñóEv¡r ÷ôþñ'ñ#,x1¯47RÕrÞ¸ßï= ã-È§îi{ÓÑÕílõnÒOû}¦^ 4§ÿ¾ÐÕ£ì©O÷Å¦6ÿÄC3>¢«oc[	«9d¼k|T&Ø3ê=MñwZêùÚBÑÉÀ÷ØÅ¶l7µ¤lw= ì?Ì«Ü»,ñ®W1ä{Å½÷µ «&¼¿!"µátÛbê¶v®Øc¢c²AXs¢¯dæø/¶ó%BH/R÷ýU?3_ Úw5Æ?Þ-l¡ý3­Û~ÐM(¦$J.p8ÊÐ+£õL6Îj@ÛÚàHÎ9Çïó!IjåùÈó´;h&m&qn-ýÑWHVÆâ8<M7t,PaC¹{Õv$>Ì¶Ìb«¦ xÕ¢=}1çÕ¢ÏBè¥Ä)R´Ìâ¯·¸FY$¹ÝïMÙ³\À1¶5)L×zÇ×VqÔYEeéÓ«?8ºáèÎqHi,f[C4±º#Ûþ<	^ZÃ[²Kó¦º¶ë¨PsÝá¹B±ìù3{ÄeEeÂC8T!ZqªPà$,¶4DÐclN6ÀÍqHÿIl § Ä#«û!t¼þÐé&õObì¶¡mùqAïM«s½-:ó
Sÿ9aRëi: 5>È÷Q$gôM+öj]5+ÈÊWjáêv NÙSè¯)!'Sªeªdze=}rÊbî²ÅFþlÄRÅFtSªªjH(À÷h){WüòÕNÆîÂe_AÁ³C h[_Æß®¨3yâ?¥<Ô~ø§Njgq³t¥¬oÎ<×MªEJ·réæ,+îÊ÷èb·ãÊÚÜÿ'§ËjJ«ÞíTöiéæÕÑP8:$Ñ»ª±ËüÁrv²:HM/X)iÒLì©¬éÀbvz¾òlnnA2å¯ë=}Ih6°fï
À	j	(Ü/¨C¨ñl¢ª=}ö
lDúèyEJ®ÓÉ,ÿH°NT øbvôjÄ²Øu~QÈ§òl¸²¨|o Ñ¬JÏl&gm×""E-íz¯ØöJ§ÆÚ%³[¡Üò¦n6Chõ zD?! ]®ä0^ØíseÍ¤°Lx<Æ¢Ô ó Þ5âBämQ36£éDa³ÔuôfÀöVã×ràû©^;>Õ0
\sJ7nX
ªAdb;%keüCeTÑ@ýü¡ÄÏ ¶sà1o{G¿üÕÁ«T%4ÎäEÝò=}ó)í3o¾Âëú¬YnÐä#ìÞ9Y(PQ
\¦	ä:ä$©= î·Óïëß~¸eH§8M¥1ø£¥ %(1è¾Ìj/ÃÀ¬&¼1Ó" kÁ+¨ëÌ7»VÝûÓùKó;ZA²æé¥ dÏ¿n>íÀ@®R¨ëv ^4÷
´"Jp¿ç®Ãsë6³ÁòÞðdpf òÿµV_JÁ]6_Õ½/=}ÃlÐ8ÃÏÎÉÈ½CÔþ¤ØÓÊÕæt{ÆL¼ ÖãÅÑØÓ-ÝcÆà½{dxÆõÀATÝRÏá2b6?7tÅ×zyèCÒ$?d{xþ¾%I&ûë-V:ìgAÞàé¼Í°@Ê¤'E'Ü'z(VÚ" ¹ö-:|&1ÈG3<x<a©VÇû!«R«ü6Ka¤Z5AýAÀø¦ü´mö_ìY<Ø[uâë8¶Ø× XýÖ@­­ûy>»À¤¨¶wnÊ m<tö[ÓïÉI¸MuñØS'´nP{mê9gqs÷>uû%Kñ§ùÆxcêR¸ª æÇûÝòå/(W×ìÿ¡)piAUYK O ÊÏxB#&Û¯nB²$âoÃÉZµ[3àdTÏëùqþôP07¯a¨Hsï;}66çRÈnâ= d-êÙßÝcÎ:òHAûþ×ÙzÜA'
G
ýyÀ|@Eã+±r³(ì({aÃ·@zÜÍî¬ÐïXWÞ7+R¿Px#+{uÖ2õwî=}Ríèx^löà§ÇmwO3¶!×ß$>cxÔ7¦-¡.¼-3yRî)N(ö$1áSõ gzÒöAªÆwÐ»'I¿VW,[5,ïÆáCéZÃ RE±ç&xûCuß¢x25äÓOõôdNµ}= *ÖäeÊÇÛåþÉ½g+Íf¥²pÉ\®!Xª¾¼Ç¸+R¤:¯3WºM-3ø!yZl0&(Yv\ê¨[ÅÖ¾ÝDlÓE.Ð2Ä¬J_§ÛN¾:ÐOÇÉ|µmHÿ7|t= Û!7%Lo-#4ÏU-Ê>¯¥RÕ[¢»ü§<ÃÌFÎúM	ê·4W©¼£´p@²èô§H{ù®¸ïäGº= ")Qúl3ª2{¼¦1EOè"U$ «««+_MR¢Bµ%s± i®ì×4ZáÅßÛ³ÏzâVèfíÆ$3ÑÒït~´Á¸ÝLz9ßo>´¤=MQdQ/V¸ÚQYÍûU¢v´©ÌYªÊ\<QÔ»ÄbXTÉÜ®YÀdµ7vãðð®û¨¼eÂÈUÑ\ÚT¿æ¬¤[Ï4Û;TÐ¢lÛ×<Ù8W+ÐÒ$,ÚzUË^ÄT¬y´AÔÐv<ÙoulÐ\Ü\(l³iäå7äC;4°²~Ñ!ÒøºSEv¡¸kjH,ÿV?B·/;¬CZ}¥|üÃfÎå÷:ja$½%m}øx«¾ÿæßtûb,®§B|êOaó&Ú²ÁËJ©Ã7àn¿DË=}RgY²½ï_òAð¢bgp¡@9ïôíÐG¦jlOÄ³U)¾= Å<<èî¿ÍBæËOSBYòB¡ý#667iè$êçå;pÈ3ä+=Má®lpÆ[ÎRÚG(CZ¿Øgk(»[2G±eä¸±®b{è±ÇÀ7Ò8®É T·û«z^$RO¡y°/-ÿ){ K¼UèÈQ{ï¾êN$c4÷È¦T.0Y;àx=}ÒÂçÚ,ÅTcÚÿ]¾8Ôjià9¶Öo{à¿­*ó¼è5¯uN¹ÄÛÅ­²î¯ÃéEP{>OFÐö§LUê°®i4~vwMúr"H(fL+ïÙ{é]¼ü[ðÂK±O Jgkÿ¤?xÿñ³wñKûò-òJoÐwÓ ôÏ»»hD°óßò
²|G<@´T¹Ç0d#äVh¸FÀRP§í±µu ù¬iª±7©å¯ç¹-Ô÷rY/ó|· F2lÇÑDüÌ®ÙB"KlNÝñ®úÁ6M-­ÛòyÖßùoOÓñ§]Í²Ï W7:ÛlMÄ»Zw¾|WªLOÎØÛlÂã/Ù@)öûjö8º\= "[ã6IRÛH-7 +À°a
ÜHdz°°ÕEµÕÎK;)"^£C²ö)h(µ²§aVÃDÇ\Íè<ô¬°eæ¡^-×%[ßKÌ=M¿wÔö¾ºûKï5:Â¢ÐÓG}yÛÏóT.ÎÜÁà\ôon
¾î?@âo3[vi[ÄZ<añåCGÛ@<6¼ Ü¸Àô.¼¼ª4#¸}SF·"YÎì+[:¡ÌZÂÔ(î|;UÑIEùÈóBLÊ5åïøY·*¼^°ÿoÌõ´r>§^ÈíMI½çúµqPjZsB=}³CsXÜ@#F¯¢P@IB)ðË= Î±0ô§­%Ô3sTÜÇ:X°4®Ø±ÏDQ>P<h,æÕfýÑ¬[¹´ü´LöÝ1YÍ\O¨Ù8\jEJ9	å×ÇÖÊ\è	MSêy¼±ÌÐzWÅ¯ÏªüûtRà¤ì#ÈoÌ}âÈ³ÒæÛ0ÂºÉÆ
A"°Ñ¸*M
I2&&Ü0ôóÎÉÍ¨FJ«ákKJM9"\Ïbaô0eÒb)30¿ÕÛ'òu£»n­Z\Ø¦$Bû5#Cvó9Ë8T"ÊÏ)ZË[èßÚÙ\ÓD[C,=MÎÎót½ò}¼65÷½XuÒZ?'u[+ó¡!±VÕÐõø¹¹Ïõºö¹	ÈÎðZHþ *TB!jÀ /z fÚ)FF7­Øþ²cvÿû¡fí{k&ñ¬Ôöÿ¤Ú³<à=M_ã ¿)Çª¶lY%  Ü4èåºo#÷æ6oé¾ÏtvËÞ²tSYõËwÐ¬ :#osdX;¬ãüYOVâ;¶ÚÀ1Oß6$ÞÐÿâÛTã.ÂëV~d¹]\3JHÁj·c"8Z¨3¹¡ 2r{;Ò¾Ê®ÙMmïcñ|üjín¹ÇY8:Aêñ.üÎ>¿Ö[%ÑØ]2¿ÂF£W1ì¼pÐÀ:|8çÖB»c¿ÓûÅµüaCªLôpÉ±|EÇ{ìþÜvÛèLe°¿BBkäµ1h+#ò>¶Ò»ãÓÂÆoº¤}ÞÅxnå² D,·Y,´é¥bÑOó2<i *ú+ÖôÁ¿p^-z3áÇA(ª57èg;3mHàþ|¼A	7n= = 'L	ä´9®"½O3ýñcGgò±ÌO:nø¼k=Mr´åWA}³øúÍlïÝ$âLxDrP:!ÏÏR:SVÜ­£5FUS1½ÿ0þæ¡-S,g§ç9jënÿL ¼1(hE½ÝãÇ>vdçè­1»cì¦mXïÂ«sé	;H½)Û¬U~ ¶¥Ò' ²gáX{tÕ1÷i§º-RÄSº3º¿nÇ:S¿¡s*2·F3ºK¦ï¢Rº½½KÉïhøô³|ëk¥8¨Ù¾@¨Ç[A±+³E¿Á¶w¤p*É¸ ï®ÜÔ%m%®Á_>lR.ç4[OþXi2þðÇÁH\#°?mAÊoï¼¦Ë9¢öÆr,wO ¯çÿË¦:\ÁB¦¬ÕÒ&w¡õ%kÆò* J:L¹Ê~èþu´N'Ño'®ð.8w±ÇkÖ¸óX(ô3ÉÏß©þÎ³ÓH5öi5S:aÞ M­Àã$ºêxlý}ÆíJJÓc%yqhàèHnG®F!¿/> Ë÷¿b_6Ô®62ª¾x°_çk$JP¶áBæB4q¨&!¤Û%ÈÝ«æ[S»±BÙwBªJZ7ò´ØOvü.ý´Ôn,}FïWþãÄª0'gáy/*½×ë±HC.ã0øñ~sùA'.Ã)5gß±§í1tWññü_RÕ#­V B)ºÝM(Â"¹e±ê%êåÐB±x¶.z­f{"âÞQà¦y?«0î]j¹y	×4¤äíç§¬»é(W<"ÅCæP_ê¬mnsRê×Ájíhñ£üçëÇOØ7K¨íÊÏ^véU%èrÎÑ§G"¢ûñ¶óWrP^§fnª¥ìj{G7H$³¸¤¥*RMüHÀ"ë¦ØÊ8®õ¼91û±Ó6H]QChçª7Û¤ÇÞËR1(öò~¿jqÚ¡BèB´qß>ª6Bª-uK2jø;1ÆUm>*À$Pb¯5H.%Ñ?§vOíIÅ¶µ[ @;q­31hK#Õ)GÍ*ËGÒ#^yiæ´±zIlæôÒát²Ï°n³ÆÞy²cZ¥R )ún]?ß²ËÙÇ6ÓÄ|ìöy ¶ëÑºhÀLæ\¨Õ8¾+|ay³íLíLíLíLíl|ÒVTÐ¥¦ ª VÄåDfÂSÌk(ª¬O¬:Ë|ÔQ¨ÊB*¾©Îlh>2ÜìDÓÝ86ó]NÙ±K°#J¸J²5¸5¸øiJ¸J|Ö´ÕÈÀYèi*Û¯WíIÆ\NL¬è¾7&÷+ñ¯lÛâ/»&ål¤àûÔõñI9lÀÎq|Ô"P#,(Ht$Â¹¯²ÂÉúÅKVI=M­u)*³iôk@:±cíM­_é~è0uù"l?°/³uwy°×&|[¾T))© ?¤CÉ¡þy9¢*Eøå>á áæEVÙ»Cw·lòàðóú¾ e®ºµ__Gîs;µØÁ¥À¤!'´@w'"x¨í,"$ã!chq¯ß.u.1øù
²ÑaÄórfÎ£Ì/¢ÕV,LrÏþðt±©Ó½éÖÝ²¹!÷¥IÝÝÞVàm´ÞVê4ÞVâtNæôNûÄMãNï¤NádüXð¸öÈ÷¨åPàpÎÛ¡¬Õó<¾@h4Îùû$qEògn= 1¡ ïÍ= 9¾áäµà¯Þ«M= ì_îjñ~ÞUö<½L	£[m)¾kIÑ¿H	¡âUo²YiÂ=M½Âék¢=M®¾hí<?¦P$,eYYcJMÿqÕÞ> õèÎÿÛ7y^î<ôSÍ]ôy>^h8= Ì}] s0,ôÒÞ^+·;#<I®ü~¼0V¡7¦a@5$ïe¬å!>Íédå´áþÚ_q$æxDQ 7{oÜÂå ½jk'ÖÀ>ÃÓíÌú}ép5,'8NWqøT&omI¸ãëÕmE¾p±ìø5þá,Àõ»¿VöÌó-Ë§L}{Ó/W0Êq¯»15*_Å0ÚXxw­Ô"iBwAéitª»sZ>ÙÌ*KLW°Ô/PÂ|÷¬§Î´µÓ6inkJ¸vSI¸Ê¦y»T»wÑ¶©6ºÚëÓTPÊìÙM(¹vâ¼Â «bÍPöQÒdxdè²m¼ádÚìcäaðS]º$ÈáÅyëÄTÀØÉýçCzåt|Þyì\:ãv´Ë=}ºà»ì¤ãD¾¥t¾¾ªÔþ×)×÷»ÕÞ¯\= Áõ!*>]
IÊôãâaEÍ$sÍFM-^ÍM-I-ù7	)	î.ó	Ê¶A,¦243RHº½¡£ ëøÊ= øçJ@Q³T#ì$ÇÉíR#ý/Uÿõ±ýnÇå1Ö¡£:Ç¨ì.Bj¼1PÉuw@¼lÉ#rL1µáýõÝmw#WãABppHÁ>ß;äM=Mi1Ó«þRH¤Ñ·XîJÊÀ7¤ªåj{®ZÉ³ÊJp£køG×µ­±&°ÔI¥Nê=};H´&ò}9yÈU¤Ê+~ÝènjhÐQD§¬¦^V)j\Û ¦T·ÀÓYÄ}ÝhÝì½¢¡Á¬ud<@;j6ø(¿»u*D©d¡onùÁìÏ(çÏ*üÁz%TÝfÙÔÜ|§´¤¿ÓÃÐðYPþÙ!ØgL¿·ty5ÜÕfÒ,Zr\s>Z§Å	®@6ÖÃÿÕXX¿Ô8¸t>ZÆ+= z,<= »ÊfÏ¨Ì¥åA ÃçÐ-O/Ð^ý=}à[»|ÀÆÂ?¨|kÌ=}ÝõV=M
´£d}KîQK¬ ÈÛüJBt${¶íºÖØËÔÈÏX_t*ØZ7ÌÞq¾´åûI2çmë'Å¬M÷¶múv«~9¥àY"%rè¶Í¦I¶ü¥¥÷÷»Õ9Ípu= Ö?Ê¦¶¡ü§Æw>ÌF6ÇÖ2qW³DXð.©ünþø'+dü%¨õõëT¤J*¯ªÑtÄ6'
mnÔÌÖ£ó3
ö¬ÛyªZg4þ08§iµ¹­_BàÜÒÕ»Ê¬Y#yâ£yµqT;.rVÍp³(FP#¯«®9« Y"^I$¨osxITâ~^ ÈÜ8ø#b6|nÉ¬Âÿ·BÅÒ&¨è2
-r mØÕa	¶5k1Gâ²¯Ïq7ÎÜøtÙ0{ÖcG:¤8+ÜÏk
;Ê!¢e4è3ÂGW[¯PÚ1ëÃYÖaùOþ>·Çj#¢Ò¦2õ9ºÎk#,_ùãÓ1«Ãò¯Ì¥$ÏbYªcJ¸\fÏ¨àéäUÞðÍÝßµÇSsüD¨ÈÒ7»°&c1}JXÎ¦L^÷ë[|¬ÇÈÔ>7(²Ô*à2^ÂÔ63wÇÊÃäM)î.=M*°ÀéðBÜ1ûõÝk²U£DÇSÑWgCjîj^/ª°)@£çjrØøÝáb ­EGÑE·÷p¡ØjÝ#(@o#8," Þ]vQi°tÞÙË;ß("åÝ]·¹ÛVªýêRf= íçrô
¬+ÛÒÚßß·Ïå«Æ= »lZùØÓJÉ4Êi?ca{YOú)n8'-ri~öÄ¨oeÜ£{ÖóÀÎ·J¸J¸ÃµJ¤£hÌºVÇÑ8ÜN6rRÿßrG3ÈçVXFÓþLÌN¿Ð¨ùdqj=}XdãEoÃE3G$hm«ÁéCùF¨úztQ÷/wÿzgQá*ÿ"Mx ú£~¡%õ»1ýVÀUÒ%\ò,ìÒ/j®	¤ÂµgXXÌ+/ö|wOa¼{'ðSå|lë {M/s¸²ÓªÛý2ýÌ,Õ¾ùfØdÑ¯í*­ùrGBÏÂwþz¾ù2OÌ© |þzÃÉù¾éÂò7§k±¡;AV	Øö/U|t(	<,Åö|%°1Âî¨9= QÄÜ:9ªpnâºÌëkÏ¦ò%Pîtçÿ:kql­VÉlhr¼c±yz"fÉ´À(#+¨7>Ùòn?+QE7úü·´ÇÌ´ØW"¼|£F{óô#¬:ûhh9d°¦O½Õ°Ùü¢v;¼D¯Êà!q¬û4û¬ÿ°·¹ZSÒIVö{Z¼äMÉ	j)W§¤c$j²ÊjÅè´À(×%ú£®øÒîÜºk=Mà4¾µF^Ä{µOX$»×;¬ªµÏÀ§1ÿhÏÏñ@ê	{^´Þô(ã$Aáà#ÿCëh49û'ËS^EPãßÁÂS©ºmHp8zHHÑo[¯mÇ?kêIñþ
Cceî%°Æî55¬M%-aÑ°eiGú Åk1:(/ÐçHmcÿÚ©¤«¨¨%lÍ=MÚöÆ·Wåbn~b9_Ñîp¹oâ%¯bò[uÖ	$áÆ/ï¼ºxBKvìðû¡¢Ù½ì^pðä{= nþZÔ%8qÿ
stýRC{ÊÃÏÿ¯*©ÌnÓ¯3©'[¬ÁÿNEhÞyaÑßúN£Ï¯T¹e±|= uo¤ÍÝXÿjC(l¼ÞÆ×VyÔ|F¾ú+=}q8GïÆV*²Á!×ÿºXà¶ WP^ÊUk
õÿÐ±èÆ:GÿÒ!G¨Ònlàm·ý¨ÖS$×gÈm!tDÉÄxAµx³J@[ ³½4?¼|m«À
ºÕy.g¶G¡D«Y÷ûªN¾ôÆf¼r´Ú N(XÍá¯üÙkÍþÖZ;"sz"v¦kÃ'SWyã)­17Ònî\ó2Ü8FkQâ$V¶æÆÏÝlþ2Â®¹;v(&g Díl'õÚC09ÜµÞ´>w\çÅZÜ#Êñ§*O$Á§ªút±£2ýG}¡?ù¥JA!Õ^Æ%Ñý y¼B÷m~¶0æ ©å|Uªô¿	ÃëÈÿû7ª,Kz)48©åRùH=}¼íÆïç±i]ü@Ãä°¢ÌÎïÕKâöÏtnöç«®YÓ#7#cÛËr¾6×m¾.£à^Ç=}àÆAÃU;Aý¯¹ÁÓÎ©QçÈ©î¶§èn?ù@ýB×ãýz¡èAtÏ[imÍlc®f,Ôó8ÿälçÆÀü¬·Î
ÿÒÂãÔ¦-Û{îYýZÿ,ÔÐê¯´#RêÑ(XMÞ= $î·â¯PÈõXNÞÛì½·Âú{"·NHP@¼m[Â¤AyxôË²AEìl¨=}íÊ|O
Hð·FÂu»=M1 tõccVúÆQg8iÉ1¸²o½aEºb¤n÷Í5¼&2$¸pÇþ¿PÂìúUx6ÒLkXuä©ßKyWCL£érGß=MÓ×$ÂÔ°Z*@ Ó´Ã1AR/.ØðÛÉ3/\\³.ÜxÁÂ»°ñª(Puù/«ÌåýÒ=}PKac4$5JFz;'+þ ¼Oc!jaFÿê¤'i/a1©½x/'ÙjËéÐR0Õ³³-^¦[Ü=M2ËduK	ÀhÍ=}LÇ¯/#E1ÇlnélY¡_eèþ*ÁCÖY%ÚDVÝÍ5ðMZcÛì%÷R¿XC\Ä©]±^n©fL}mâ·F)öû[NÛ¦RsÊ:¨jÆðº¯{Ø=MFrè×ú²×:Ë 1å8Ë÷ð÷?qZÝ u
N6 Ç@[µ ©­kÁ0Ð¥æX{FðM<ö×øÀIÈ9¾ºÐ»#{NL= MªÄSÀðê­é	Ç
êëUwXUkÀù¾PØºåÐ ±Ü_æçÈÜº1~XcÑ¤×Êp¹bÎ,&×»²ÁÎÌ³@pãX	R2ÂLÇëdÛfÚûvß|Ñ½J5æÍ´ùý"ÊlîÚL]\ÉÞÈ/föO³Ü3àqÜfâ¯^çÙ8ÚÔ_£F\ÛHØ,=MËð£<þþ|³ºQgì>3·ûBRÐïóEUîg?=M %º= Þc²}³ò!äÈã[WþdÍ¯­ãpoíRRx·E)¡ø'þSáÈðH{K°ß¯¢QkVw$£âìþ*=}~ÞYvVUðÀnÃÍÞã~á¹6\ÚDoÛTl-ÝÉöÓfÇÌ³.9Õ§Üû³ÔÖSY<$/pà@a¹lÑ*ö²Ì'¬Ý*0$Nª¤òüD ÷¾ÝÔÜrÇÏI¢ÕÔ¸ØU¤´,¦HÅ=}ø{Ò)ô£À2Mz2Ützk@áÌÝ­à>Öö´?xõÒÑ/§yÎÌ×üµ\úHØ\Ûív×è±ÜU¡[}[ÉËÌýSÝ¹+Y¸ØaßØÔüW¤L²üÖãe)0Ù¼¯6èëh\¾ü~ÑÄDÐ5n\ÎÔ {Ù¤aÛ_Ü<P§ÙÒú7±ëê0fG~2uBH×/òý";d·vJÑRG1j¥-¶1é3ÌÜìÝ¸±
¤ÖÀ°Ù\I0\±¬üêÏ$ ÙØWÖ ÜÙ\÷ýÇh_ºS´(³aìãºÞ§7QóÒ=M»''J­ºF´Í8¸ýöÀ[Ð¼vkX¬éØc >Ã|øÓûÐ'¯©ÑË[l_-7)¾Ã"ÑÍ	ba$ó;7ñqjùÉ9q<®úyä0#-Uðñ¸+=}ßH\)^R»cãpÏæÙ= ]È~½ÉáÛ³·:n]ä$Ê/ñ^|\Ëþ=}Ü²þq]tÑÄPP æ©¦¼ÌÌú*})CH0ï^DVF'ìåå·ÿ:b,æÅÛ[XIö^ÁopÛ~áSÆêSkïåÉ.ôe_]³1½ò5ÍâÚÐÏ-ó!"#.µ +¸m_±l±2#¬æ|ëEÁDÁ Ö¾F8´Ü4»¿§ºL´Ã|Ò×¬WÈ\²ë¨ªÒã#T©-.êÞ°¯°\9ßâ¢Ös{^m}] fcâb.ÃD<Û«¨Ñ\¼¸ L,:$°ªÀ;´g&³&mÎøùéY4Þ
/0D^:£r¢d1ànÙ=}7ìâº·§}ãDþ´&½èbÿ6WßÉÎ:ÈãçPW©òìôØþÃ¡äUÚHÖËLÈçcxêìÓ÷}t^ëèT}½<ÿºõKz¬<Ü$ÓxK)ê¡5§íúó
¤ «"&ñg_YX{kÿg'Á!/uGÍ3õHbtqiwâ/unÃÍ®Hu=M«= [q^PBJ°Z©ÌXÃrí8ô|ï½'þrÐ~ahV®L-µ
kÛLæôs4¬F8¤|×Ô8.¥äÙZn x0|jÙÎV@-²R9«Úzâ= êÇ<ßí@®§{L98ÕU6²­GjàñÃ¡I¼O§ärØö:.º&¾¿£Î9QÓMì-m¡¢éÐ £ðËÌ5ÄbýÃÓ~Y6çú
KTN.ºbìµñÑz^ÐìÀ¨£ºÌ¼Û#NÊØ;4¡U­£¢^±}Í¼bñË+vS³2¦ô*ú¸õÀ\pÌ
wHdkK-l,z#¾[?·ÞdàKeÎÚÓ&üWÿ¶§Ú ÉÊ®Ú<úüj«FeJ{¯ðdgÑ|Òí­µtØRåû¨8LùLxÏbÎfWH®ö¹ø·-°=}»oÙhóÖÀÈ÷åµËtfºúÇ^õ,ÔÙ¨¢]£(&ÀS1ð­Ó;xüXù¨Ì:yo]Ã^H½øN÷2º"áCBøY»cõc}ð1x:$¤sZºÏw@ ¼Ä·~qR¿^jvøò×ogvùßF,Ïâke>óT7|°tf®Ñ>Ü¸uÝÏiq_al@´ã»[!=},»èLe,<VC×ÐWD©=M/l«Ö6{U%ÔR±
ßg¾bÀò¢×¬XxSïõüÅ¾ªÐEÕ¢j/3^¦7(óýc¦<¾ÎÞµVÄlUßgvÉCæ·V»5ß~kÛcXøÚÍÁ7¤$Ìæ¡ú}¬ÁÚ=M ]ü¶»«$¹Î§y9bznáküÇ9t£Ã$í=M6Qfx=MÈõôqð+½²WöÑkõ©Æ×%vBb>ïLØmwøÀêh*®Ê-ßw4»F²O!Ü¿9}[Ïo¦çD©=MK·"¼©¡ð¸<k»úÍêØPs¨
Ï¡©ûÚÙêtq+³Xð}8\¥iÅàlGÂ«@cªc%m9³#Æ¼=M¤ÎÚD0AQ=}0Dá^âTè_6h²Ûiÿ}}·[¼/iöc<%¢:lhp<¶s]ºr÷ïÙ2k]q¬éJÐAÞÏÐWn½Ëêìÿ#ö#8{âö¹¢[¸Ìªt(:Ða8¬V¦F{\§
ßKG¨@4)óÀÄ·¼òEjÌ U:©§f$_èÚHIÍ© ¼I\)ý~HÒJÿN±z{6bªHìÙU¿È°ÊváÛ©ôd/¬ý#f{yxÏ;µó6°¥ÕÞÀ²#¤Ð*ÄªOæq¦[EÍ9ÇhÁ´ÊÚï5%=}»ð9/Ñ!eöâsßQÙ«£þ2áËyDÄKÆkcÜ¾5´ðø©nÔ³òQsA5íÍo\ O7ÉdõÂø·¨CÔÛníUy/Xd= äÄúWõ®&=}P,i·iÞ3®QÒIÞâNO4âCñ0®ÄÒäÿ¡XaL)ø,þ+\'¢«·5j¯*®=}í,;;~zªMD7Ç£ñPe.7¦Mk9àìñkÇÙ3Ü¡ÁÿÛTÅµ×ÓuywDiË)mµK}=}%A³·ùç:Y´J~ìôìÁÅOßb0à}x©¤ôË:h{UäÂqÆß¹¾Zo´þçð²?ÿÊîÉ4L;öÿQ¢º;ªL=M}m§°¦ ûO@x
És+~¿kéË'T$>b×ºf§9ðîw(ÒniÛXË+,ç41é£º$½¸;¾©¶=}ª¬¹m¸Ûô= wÞñ·aY3ün¡"ØüK9¢ÊÃR0)7vâÄÍ­|ê¦o¤ñÁ¤Ä%µËÅ£@HÓç¡%»¡äî¥´ã²£¤'Ô}Á¾÷çVà»+/íOb_TsÎ$-Øöp_±ÜÆèÍ]À ¥þð Ãc8X,ôTv¸
¾Ë/yVh¬¹Fd °j"wç5¹¶°Hº ¥L¦ÄjÓ[þÕª·îÑ«$=}[E	ç]|O¹µÕLý÷½+ÛWÍ±¾ÕOfÐ=MýÏHlÉtá;ðd¿(øK@N=}üDÏfg¸5ç£''lV|Å3ä¸fgò}= ús
²ÀÀ«Èì)ËI1þâ×¶XÈ¦W|þ¬UÿdlQt¸ÒDë°ÌeK¸-&±_Q@5ò¨lx ´j÷ÃX]ýÚÞ}$IÎH ÚxIUÚËÔdY-çQ5Q 7	·[(~_ýàB¢X0ûê²¿Ê¿H®þ:jãr£§XWÖ6rã¼Òm¹>rh."èÊN¨­õê#Ï8Ä8rÛh/Ã1%}¨LZøÅ(Ì,QÈïG§ º3Ô#ÄÊ
M Ü§y°úFmÅnÀ¤ D-µMA lkúFdÅ0<¿÷.UWEüâ$9q!2}éA®Ø²V= ÔH¼©GG1ö{2Ò¶z:bG«ØZ£¢»cùp©uQbnPùº8Ö¦¤_wN°ý:-® pcx¨Æ
Fô9FmKßãlsÊÁ³´^xãÆ_£«Oë^¸#r;n;SÃQ¯ârñZ'kXK§i÷Ò§u0×úQð>÷»hÁt¾èNºÁ@yiß2]¡@'»r¿ÆoøE§u¨Y-ç1Û@+Ä/9pÁ¾±Õ'pÃ1)&kX|ó~á´Â$Võ2!}G»¶?IÚÒxòÆ_¯Ò@kô¾½îðô'ûÙ2öP§ :æÉ¶Ï\èÎÑD¶ØDÂ¯ârù{ÌÔÈ÷Ë«Ðlië\.§y¯­ârDTcp	NlV#2^'g¨CXkÙÂÂRíu1>+B}ñàÌØ_ÈÅ
¨öËf!}ck|É§¤3âèùÙïMpºÊgYÒûôÏÍËÚSkä¡\.bòo!WÊúò[ü3JTjiÂnËë3Æäº=MÊ¹\&4Ko}¶·XôXÃ8õWWå)= à2µ	¦ä«ÚFXK§}¯z-ú®\«Ó¨Õ552[:â2u0öâÈSXÍ²h­TØÇs\.£yg&Tô©3@lÌÇ.¯DlèB¯âÂ#sJ¬¾}¥&>Òç)'v0þÆ_¯JT¼öUãFÖÂ×Ú%QöÂnUÜx»°ñµW\¯¯¥²p.r|ªF	*É ¡Ø§u0·Ýº}+èûÚ[ùlw\YÂcS\.b2^/}Ëü= ôü£LGXëÖË@+BôÑÄöØÎ|ü±Üyg·L{þð;·"É>öñnG$L¶Ó¯û¹Ì­´úÛæK#ò_CGÜ:[!ra°ëFËÍ¤a÷¥ .¸6ûÑÙUöWÃ¾ÓqÜ#èóÈ <§¶-bzÌ¤	FJ#2{Æ¦gIÂÞ'0>â_àVïÖÑNµ Ìï­I3Ê(¹ë¼hWêÊ[6ÃÝµ15öð-c»>2SÒpÖãlË±Ñà¥ÊdO¦ÿXç*= Ðn¶Çµ« Ej(W´ççý×Å£ð¥¯ÊË­·¹Ïj2ºG+~2à'£ÛC´¹ÑH3ö-®íGûâ'ªEóõ®Ëªà*Drë\-{T£õ6©ºòÿ-âI¬Å­ÇP Øå[ÀEËub}ñ£#HNÞR\z[~ .è¯âòc!!ÓaËì2ÓìÈ©êÀòQ½+ñ¬_§Vg
ß2]çPÇâL¨·ð~b±m-çqD<.ä4yk/VP$â§]¯ì×&=M×>pÓS¬ÆC_K%Q¥ s»tÂëÅt­âQ;ÈV	ìÒ)ËÎ=Mêöâ»¯Qïrl«xz»?-ã1¯7ÛZ·2ñMAÄ bY-i2VljßFÞ7[ÛdÜgj¹Ðq$!;q; "H¨WMÈH}èGø|í
Ô¾X¢ºØËÝBÄfH>!,z°§ðÉÇ«h²N= ¡ñ~#\%Ä¸+ØãäªC²¼¨°¢eÏÃÁãæÞÙÑ=MáªØèSÁ{VçØ@ÖTqEÄN\	ÁËP÷Ø52dâºÊ3ck~40ò}Ñ]8²BÅYèÜm_n»#r^/}cLÐ jÄËHè<!"}é!ôK};Ï³|[VMd)Ø>¸§<ª»![Ìäg98ÁÐfÏ6\Ñ¿Ádx¥Î§³«á
%ór|vºÖóÏX¯Ñ268K¥2mâêû
Çj@;¸%Ø©)ä5ò*w¾:}#²YØ$4ËÝ2]3$~Sc= 0wPnåqßÚY	Yób³¸üÙQ ËàjQ@ç:-ëúÜ×-º(hQìWÖyÃÏm¨l·õraÁ¾G ãLK¡´ìK"}ñ%ØqF"ôÖ«·r¬ðàBJPt«u"¢¨õÖjS¹gd5ÒÈIóbø|Ôü½E1îÆ_3Æ|R¯~Q7ÏÔèK"è7ý>^ë
 ×Ô :-dé!dë¹Fø ÐâÆûC2³´Ï1çw[[ì»çÅ_h[7$LbîL;|É¥ôq?Áf/$ìúÏE?Ù NÝ^-éb>Ñàÿß]mÝíÞ1ýøéãl]Ýâmýýÿåþí!½Þ]Þm[ùDÃþÅ*]t±éãWÌ~4ãDìBº³º­+,Ñ9¤ÝTì = súñÒþ°= ¦$+ã¨Ýä*ÓM®èPMq	Ïm2Äë/Ïí°ª% !¼Ü¶ýpÉåí];P¨´å¢û3¹ÜñvuAÖTÔC$SA¥ø;$3pðsOËkÒ´F)*zV6×^áþ*= qáÅÝv3DsóßsÇè©´i =}î6s¥gØÇÆ8Ùø>NJý ¡×W|BÕr2±sZ=}J26ñ^¿^mï<ì]ÁÀ#±ÖHbÝNu_Ò§È-@×ë©%Ë{gUy«KWªæ~ôâQMg#5­3íF¿úU Ñ¹	P»V$;®u~Ð5¶nA¥x9½d6ÑjPëéßÜàÅèBìªCTè¸¯7(08;²ñCÁC¡BQêöÐsª6ÊDYJÕóV+\D­Ë ÜÙºÙTÉÜÞiÜÜxòÝÜ²4×4óáÿl>mRâû¯zBÒvssa²øs¬Û¢rßUr>÷^$³æýÏ.xîÎìÖÏôÇ$Í»dÓ¸ª^ì{ó-,{Ê>Kaæä·)eÎ¹^7Ô#x®m_1Ý¼í:õ ÅÝËd÷ÿ/gÚèù7B^³$,KÁª)ì×fíÎPÆÒÜ¥Å°{åX¡~¡j}XôÕÃÇZé¸¯Vro;ØîûÛszFÿÌ&yì¾àÛ¾_}}ûòKç¹ªÚ= }t(Îlf'à²»eL=}aãx'¦ûniÊ¦#1¹üoB]]­Ýã~ó¹³\,ÇaÅFWæÙNHæ0$xïÓ_ü#ïL	[ð_V÷µ= ³Cñ©I<+f§g'LÆ?bû!cµÐGzóöÂÆõ	= ¿$ñÄ=}Á×qÄÃúùt3£B0üëGÓVÞ¨= µS§úbT¹QO É6
iv=MoD®x6Li¡ì®¾¹HÃ»Ý#ÖnÃË">à~>i8VÞÚÔ.qL²ñ ¿æg*¬vL³!0#l£~óÖ{tÐ:­$Õrÿ
þrºÙz³n	8Kçî¨eMù!Ø{"ñzç@±d|¸ýÊÚuÙ£÷+U7ÀÄRì.)ûò uÚp¢x [ßFfÛ@è@ôÃÖt°SoÆsòS1±÷sØe¸;N¥»º©­&Ï¥·D-}q§INüq7V?0a°ø×|' Ò#3Ó»4Á©¸ÖÙ yÌ'°#_ÿ³v
Oó3S¨û}=})í·ÄëÀí\xýZú¡:à5|ìÜT®)C38<¯³ù¢Ø¡ñ;ºw;çÕÀÆF¥r[&ù°hÎ«9ªÒ³¡VÅP5¾ÿ4¼eín«êÅçiYíaZ­ÙüdÙZIUuH¬­öo*}ÀWë[@,?¢ØUTÔ"\²]Óö~y6Ë sû µöòcÈùRi3¹}#÷Z$ZóÚnvÈ{=}ín8EØÿÇäÎõ×¢CÒY¹1£KyÙ õWvA<R§ço|¤t[ÉjPÚÌéª«C~!7R´|ü´ÂÇð7p¯õNhñIïØnei"¬fUp= j"Æaxª-=Mw©¿Í 	é,7ûÔë&ÚéiÔ&Vð¨ñÍz(%8;À®¬~J1Â°ÖëÇ¤:1|&eµaevÞof uJw¬¥ÀÖÂáh¦ïM¸âJäÆsíhå!T=M¶sÝ)gbíü*¦ÿ·À(w©g	OiVxD%Yÿj³	L?0ÉY?Ã­4L¡fâÅÎÔã¿RM6¢ô^è±¢ºÊãëàÕR<?ÀÒ3±ïwå´B2Iä òÅö%ÊÈn)xfØÍõ3h=M°×àO´õ\kÌÖ ut$ím?®sG£TLÿC.'È¬{¨wtYØáö«ÐÛ¨I\|d= $O×dóF·)@úzû$ìLÍëj|°5Yrä*ÞÉ÷j×Ðù|Eç°wxVÔ~Hò q~ùÂ(ï½g÷9­Ä*.Òe»¬È*î©È Y
àòÅ¼]wí;»ãE$¿OÊ D¼zALý&»Åº5¡kÄkÅO$¨cf;0Óûrô|)kþ×èøl=MSjà¨AüNFÎë³W¾Ì³·yÙËG¡ô=MÕ.g9}û¶z¤¥ù²!Õü,P	XZ<öÎþ¾¡6G×å@¯XÉûñT8 04&¥ÒäA±¼Æ÷ò¤Û!µL·'¿'uÙT;å"ÿ_AS:L<àÜfÄægw_Èºal¼	yOv2í<u'¸z9¿õ@w*Ïóæ+G©ý³#OÆsÀ/cÛ¡{Á©ªä©SRA1&È(E£*¨åá®?4¢)Òû{2Ù¢Ø3_4nc·ÈWAqVÛðY<rÎ+k¨°4¤Rlðõ<+~äo<õ>Kj4Æ±ØÍË6À_5\
Bél ­Ì×¨&í"¤ãÙh«-úUíÐÒq¨Õ®VìÒwTÔôuª¨ïI^þ(¶-ðja_\hðnÇgù»fÛÛÈ¶Z±m¬O¡9!F'üWÙå	þ©mw9gP¬N'ï¶
³,°
gXUÃïÛ(Ï´]iDòÚ?«EÈBl6Ý ÖÍAäZ¢VYØ×íÊT®ÎU
 HÜ¿¬.WzÚ­ö. ¹¿ú©)hB»9ø6ÛérAceL¯ç
9g¢ya¦%®S+c§S9²×XÛ§Xl÷t	¢X,ãÎã¼QîÖöM§ÉeOG©F9Äe³e#+üBè7|0
r ÐKä»I± ih£¾z­]ÈØY,¿:ã&*»P&Yâù6VÃ>PµÚ8çºìêöø\s}Ê«»ühÂ¾ã÷ù9VñÌ,³Ùµ©o{áVDOMøú¤uX3t:6í©5j%)ùÿeWÒsd{½±H¦]¸ä#%2-ýw¡{¦2c1¶ZÇô{~	oz¨õøFcÃ³!S~Î8í¾w þ¨Ë&Øµ
g¹¯´ì±Ñp·¯Æúj!Ùê3û|©Ña°9èó PSàj¨ÎZ®%WçÇ&Õ¹0 Á(d¤=M_¸tð÷û(×ÁÌ»Êú@\åPË}ãH:¥/vªËß ®è" \Ð=Mî¤kÛ(ÝN¸µ[ì\Ú¢µ_<U¡C×·9öbsR¾5rqêïðÙd@Ý
¸êÃUZ´=}ÆÉ
CU¡ÍÌ]Âuf¸i^ÍN¸<ößiIÒzWHÈDkòPë­Kã.í»+{J¸V0¸J¸J¸Ã³J#Ä8+KÉA¥NAú¬Í)ôÂ¼¡%°|ù(JPsS±E¯j=M-2Þ[6+Ïû¿²h$É³0= êL,§D1ÌJÈBrÚ YÏxSòRFx¤ÚK+ÐÃ:&öôêGº´;ÌúÏà7Ðr´Í6I)ó÷~~àrOy­E\ÔfËøª¬ÓFÜ§ìpQ¯{¨EO:.ÆÔEÊm¢Ä¹#{±
r÷|ú
*ÔàñT' 8KpLjúwù@Q(HÎj{¥¦SÙ01TÀ7F<â<$êÐÉSLVa·ËEk´&[[Ê×zôEtF@Ë9KV©ÇEÙK¬)G4WÛWv3ýn§ÁçÂxârjz= phxdtl|\=}-M¥ìÉÜ\¾Ù%Á?vq³¾Ãð6æøÇ]\C"3ú¹ï 5ÞÞçpXç)z²^Rû÷üoõ{µ(âw]WT½Ïm§Cö4&t]Ât[bìÓ®\%óêëÌÔfìW´@¨ÁÚ_ª÷n xV½é9]MàËàUßÍ/»äµÝ<½äÙÝåáýõaY¿DÅìZÀìØüÛ£üÞÿÍ$Z-×8Ò\ Üb½RLhuñ®äâøþsBV_»ë»Um3
½ÇaztÅò¬¼Åâ` });
  var imports = {
    "a": wasmImports
  };
  this.setModule = (data3) => {
    WASMAudioDecoderCommon2.setModule(EmscriptenWASM2, data3);
  };
  this.getModule = () => WASMAudioDecoderCommon2.getModule(EmscriptenWASM2);
  this.instantiate = () => {
    this.getModule().then((wasm) => WebAssembly.instantiate(wasm, imports)).then((instance) => {
      const wasmExports = instance.exports;
      assignWasmExports(wasmExports);
      wasmMemory = wasmExports["k"];
      updateMemoryViews();
      initRuntime(wasmExports);
      ready();
    });
    this.ready = new Promise((resolve) => {
      ready = resolve;
    }).then(() => {
      this.HEAP = wasmMemory.buffer;
      this.malloc = _malloc;
      this.free = _free;
      this.mpeg_decoder_feed = _mpeg_decoder_feed;
      this.mpeg_decoder_read = _mpeg_decoder_read;
      this.mpeg_frame_decoder_create = _mpeg_frame_decoder_create;
      this.mpeg_frame_decoder_destroy = _mpeg_frame_decoder_destroy;
    });
    return this;
  };
}

// node_modules/mpg123-decoder/src/MPEGDecoder.js
function MPEGDecoder(options = {}) {
  this._init = () => {
    return new this._WASMAudioDecoderCommon().instantiate(this._EmscriptenWASM, this._module).then((common) => {
      this._common = common;
      this._sampleRate = 0;
      this._inputBytes = 0;
      this._outputSamples = 0;
      this._frameNumber = 0;
      this._input = this._common.allocateTypedArray(
        this._inputSize,
        Uint8Array
      );
      this._output = this._common.allocateTypedArray(
        this._outputSize,
        Float32Array
      );
      const decoderPtr = this._common.allocateTypedArray(1, Uint32Array);
      this._samplesDecodedPtr = this._common.allocateTypedArray(
        1,
        Uint32Array
      );
      this._sampleRatePtr = this._common.allocateTypedArray(1, Uint32Array);
      this._errorStringPtr = this._common.allocateTypedArray(1, Uint32Array);
      const error = this._common.wasm.mpeg_frame_decoder_create(
        decoderPtr.ptr,
        options.enableGapless === false ? 0 : 1
        // default to enabled
      );
      if (error) {
        throw Error(this._getErrorMessage(error));
      }
      this._decoder = decoderPtr.buf[0];
    });
  };
  Object.defineProperty(this, "ready", {
    enumerable: true,
    get: () => this._ready
  });
  this._getErrorMessage = (error) => error + " " + this._common.codeToString(this._errorStringPtr.buf[0]);
  this.reset = () => {
    this.free();
    return this._init();
  };
  this.free = () => {
    this._common.wasm.mpeg_frame_decoder_destroy(this._decoder);
    this._common.wasm.free(this._decoder);
    this._common.free();
  };
  this.decode = (data3) => {
    let output = [], errors = [], samples2 = 0;
    if (!(data3 instanceof Uint8Array))
      throw Error(
        "Data to decode must be Uint8Array. Instead got " + typeof data3
      );
    feed: for (let dataOffset = 0, dataChunkLength = 0; dataOffset < data3.length; dataOffset += dataChunkLength) {
      const dataChunk = data3.subarray(dataOffset, this._input.len + dataOffset);
      dataChunkLength = dataChunk.length;
      this._inputBytes += dataChunkLength;
      this._input.buf.set(dataChunk);
      let error = this._common.wasm.mpeg_decoder_feed(
        this._decoder,
        this._input.ptr,
        dataChunkLength
      );
      if (error === -10) {
        continue feed;
      }
      read: while (true) {
        this._samplesDecodedPtr.buf[0] = 0;
        error = this._common.wasm.mpeg_decoder_read(
          this._decoder,
          this._output.ptr,
          this._output.len,
          this._samplesDecodedPtr.ptr,
          this._sampleRatePtr.ptr,
          this._errorStringPtr.ptr
        );
        const samplesDecoded = this._samplesDecodedPtr.buf[0];
        this._outputSamples += samplesDecoded;
        if (samplesDecoded) {
          samples2 += samplesDecoded;
          output.push([
            this._output.buf.slice(0, samplesDecoded),
            this._output.buf.slice(samplesDecoded, samplesDecoded * 2)
          ]);
        }
        if (error == -11) {
          continue read;
        } else if (error === -10) {
          continue feed;
        } else if (error) {
          const message = this._getErrorMessage(error);
          console.error("mpg123-decoder: " + message);
          this._common.addError(
            errors,
            message,
            0,
            this._frameNumber,
            this._inputBytes,
            this._outputSamples
          );
        }
      }
    }
    return this._WASMAudioDecoderCommon.getDecodedAudioMultiChannel(
      errors,
      output,
      2,
      samples2,
      this._sampleRatePtr.buf[0]
    );
  };
  this.decodeFrame = (mpegFrame) => {
    const decoded = this.decode(mpegFrame);
    this._frameNumber++;
    return decoded;
  };
  this.decodeFrames = (mpegFrames) => {
    let output = [], errors = [], samples2 = 0, i = 0;
    while (i < mpegFrames.length) {
      const decoded = this.decodeFrame(mpegFrames[i++]);
      output.push(decoded.channelData);
      errors = errors.concat(decoded.errors);
      samples2 += decoded.samplesDecoded;
    }
    return this._WASMAudioDecoderCommon.getDecodedAudioMultiChannel(
      errors,
      output,
      2,
      samples2,
      this._sampleRatePtr.buf[0]
    );
  };
  this._isWebWorker = MPEGDecoder.isWebWorker;
  this._WASMAudioDecoderCommon = MPEGDecoder.WASMAudioDecoderCommon || WASMAudioDecoderCommon;
  this._EmscriptenWASM = MPEGDecoder.EmscriptenWASM || EmscriptenWASM2;
  this._module = MPEGDecoder.module;
  this._inputSize = 2 ** 16;
  this._outputSize = 2889 * 16 * 2;
  this._ready = this._init();
  return this;
}

// node_modules/mpg123-decoder/src/MPEGDecoderWebWorker.js
var MPEGDecoderWebWorker = class extends WASMAudioDecoderWorker {
  constructor(options) {
    super(options, "mpg123-decoder", MPEGDecoder, EmscriptenWASM2);
  }
  async decode(data3) {
    return this.postToDecoder("decode", data3);
  }
  async decodeFrame(data3) {
    return this.postToDecoder("decodeFrame", data3);
  }
  async decodeFrames(data3) {
    return this.postToDecoder("decodeFrames", data3);
  }
};

// node_modules/mpg123-decoder/index.js
assignNames(MPEGDecoder, "MPEGDecoder");
assignNames(MPEGDecoderWebWorker, "MPEGDecoderWebWorker");

// src/audioheader.js
var asciiz = (bytes, offset, len) => String.fromCharCode(...bytes.subarray(offset, offset + len));
function parseAudioHeader(bytes) {
  if (!bytes || bytes.length < 32) return null;
  const head = asciiz(bytes, 0, 4);
  if (head === "fLaC") return parseFlac(bytes);
  if (head === "RIFF" && asciiz(bytes, 8, 4) === "WAVE") return parseWav(bytes);
  if (asciiz(bytes, 4, 4) === "ftyp") return { container: "m4a", sampleRate: 0, bitsPerSample: 0, channels: 0, totalSamples: 0 };
  if (head.startsWith("ID3")) return { container: "mp3", sampleRate: 0, bitsPerSample: 0, channels: 0, totalSamples: 0 };
  return null;
}
function parseFlac(bytes) {
  if (bytes.length < 42) return null;
  const b = bytes.subarray(18, 26);
  const sampleRate2 = b[0] << 12 | b[1] << 4 | b[2] >> 4;
  const channels2 = (b[2] >> 1 & 7) + 1;
  const bitsPerSample = ((b[2] & 1) << 4 | b[3] >> 4) + 1;
  const totalSamples3 = (b[3] & 15) * 2 ** 32 + (b[4] << 24 >>> 0) + (b[5] << 16) + (b[6] << 8) + b[7];
  return { container: "flac", sampleRate: sampleRate2, bitsPerSample, channels: channels2, totalSamples: totalSamples3 };
}
function parseWav(bytes) {
  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const id = asciiz(bytes, offset, 4);
    const size = bytes[offset + 4] | bytes[offset + 5] << 8 | bytes[offset + 6] << 16 | bytes[offset + 7] << 24;
    if (id === "fmt " && offset + 24 <= bytes.length) {
      const p = offset + 8;
      return {
        container: "wav",
        channels: bytes[p + 2] | bytes[p + 3] << 8,
        sampleRate: bytes[p + 4] | bytes[p + 5] << 8 | bytes[p + 6] << 16 | bytes[p + 7] << 24,
        bitsPerSample: bytes[p + 14] | bytes[p + 15] << 8,
        totalSamples: 0
      };
    }
    offset += 8 + size + size % 2;
  }
  return { container: "wav", sampleRate: 0, bitsPerSample: 0, channels: 0, totalSamples: 0 };
}
function describeDeclared(declared) {
  if (!declared) return "";
  const { sampleRate: sampleRate2, bitsPerSample, channels: channels2 } = declared;
  if (!sampleRate2) return declared.container ? `${declared.container}（未能读出规格）` : "";
  const khz = sampleRate2 % 1e3 === 0 ? `${sampleRate2 / 1e3}` : `${(sampleRate2 / 1e3).toFixed(1)}`;
  return `${khz} kHz · ${bitsPerSample || "?"} bit${channels2 ? ` · ${channels2}ch` : ""}`;
}

// src/decode.js
var BUILTIN_EXT = /* @__PURE__ */ new Set([".flac", ".wav", ".mp3"]);
var CHUNK_BYTES = 1024 * 1024;
function abortError() {
  const error = new Error("分析已取消");
  error.code = "ABORTED";
  return error;
}
function checkAborted(signal) {
  if (signal && signal.aborted) throw abortError();
}
async function breathe(signal) {
  checkAborted(signal);
  await new Promise((resolve) => setTimeout(resolve, 0));
  checkAborted(signal);
}
function canDecodeBuiltin(ext) {
  return BUILTIN_EXT.has(String(ext || "").toLowerCase());
}
function downmix(channelData) {
  if (!channelData?.length) return null;
  if (channelData.length === 1) return channelData[0];
  const n = channelData[0].length;
  const out = new Float32Array(n);
  for (const ch of channelData) {
    for (let i = 0; i < n; i += 1) out[i] += ch[i];
  }
  for (let i = 0; i < n; i += 1) out[i] /= channelData.length;
  return out;
}
async function decodeWav({ readChunk, size, emit, ensure, signal }) {
  await breathe(signal);
  const head = await readChunk(0, Math.min(size, 64 * 1024));
  if (head.length < 44) throw new Error("WAV 文件过短");
  const view = new DataView(head.buffer, head.byteOffset, head.byteLength);
  let offset = 12;
  let fmt = null;
  let dataOffset = -1;
  let dataSize = 0;
  while (offset + 8 <= head.length) {
    const id = String.fromCharCode(head[offset], head[offset + 1], head[offset + 2], head[offset + 3]);
    const len = view.getUint32(offset + 4, true);
    if (id === "fmt ") {
      fmt = {
        channels: view.getUint16(offset + 10, true),
        sampleRate: view.getUint32(offset + 12, true),
        bits: view.getUint16(offset + 22, true)
      };
    } else if (id === "data") {
      dataOffset = offset + 8;
      dataSize = Math.min(len, size - dataOffset);
      break;
    }
    offset += 8 + len + len % 2;
  }
  if (!fmt || dataOffset < 0) throw new Error("WAV 结构不完整（缺少 fmt 或 data）");
  const bytesPerSample = fmt.bits / 8;
  const frameBytes = bytesPerSample * fmt.channels;
  const seconds = dataSize / (fmt.sampleRate * frameBytes);
  ensure(fmt.sampleRate, seconds);
  let cursor = dataOffset;
  const end = dataOffset + dataSize;
  while (cursor < end) {
    await breathe(signal);
    const len = Math.min(CHUNK_BYTES, end - cursor);
    const buf = await readChunk(cursor, len);
    cursor += len;
    const frames = Math.floor(buf.length / frameBytes);
    if (!frames) continue;
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const mono = new Float32Array(frames);
    for (let f = 0; f < frames; f += 1) {
      let sum = 0;
      for (let c = 0; c < fmt.channels; c += 1) {
        const at = f * frameBytes + c * bytesPerSample;
        let v;
        if (fmt.bits === 16) v = dv.getInt16(at, true) / 32768;
        else if (fmt.bits === 24) {
          let x = buf[at] | buf[at + 1] << 8 | buf[at + 2] << 16;
          if (x & 8388608) x -= 1 << 24;
          v = x / 8388608;
        } else if (fmt.bits === 32) v = dv.getInt32(at, true) / 2147483648;
        else if (fmt.bits === 8) v = (buf[at] - 128) / 128;
        else throw new Error(`不支持的 WAV 位深：${fmt.bits}`);
        sum += v;
      }
      mono[f] = sum / fmt.channels;
    }
    emit(mono);
  }
}
async function decodeBuiltin({
  ext,
  size,
  readChunk,
  expectedSeconds = 0,
  createAccumulator,
  onProgress,
  signal = null
}) {
  checkAborted(signal);
  const e2 = String(ext || "").toLowerCase();
  const head = await readChunk(0, Math.min(size, 64 * 1024));
  const declared = parseAudioHeader(head);
  const totalSeconds = declared?.sampleRate && declared?.totalSamples ? declared.totalSamples / declared.sampleRate : expectedSeconds;
  let accumulator = null;
  let rate = 0;
  let written = 0;
  const ensure = (sampleRate2, seconds) => {
    if (accumulator) return;
    rate = sampleRate2 || 48e3;
    const span = seconds || totalSeconds || expectedSeconds || 1;
    accumulator = createAccumulator(Math.max(rate, Math.round(span * rate)), rate);
  };
  const emit = (mono) => {
    if (!accumulator) ensure(rate || 48e3, totalSeconds);
    accumulator.push(mono, written);
    written += mono.length;
    if (onProgress && written % (rate * 5) < mono.length) {
      onProgress(`解码 ${(written / rate).toFixed(0)}s`);
    }
  };
  if (e2 === ".wav") {
    await decodeWav({ readChunk, size, emit, ensure, signal });
  } else {
    const decoder = e2 === ".flac" ? new FLACDecoder() : new MPEGDecoder();
    try {
      await decoder.ready;
      checkAborted(signal);
      let offset = 0;
      while (offset < size) {
        await breathe(signal);
        const len = Math.min(CHUNK_BYTES, size - offset);
        const bytes = await readChunk(offset, len);
        if (!bytes || !bytes.length) break;
        offset += bytes.length;
        const out = await decoder.decode(new Uint8Array(bytes));
        checkAborted(signal);
        if (!out?.samplesDecoded) continue;
        if (!accumulator) ensure(out.sampleRate, expectedSeconds);
        const mono = downmix(out.channelData);
        if (mono) emit(mono);
      }
    } finally {
      if (typeof decoder.free === "function") await Promise.resolve(decoder.free()).catch(() => {
      });
    }
  }
  checkAborted(signal);
  if (!accumulator || written === 0) throw new Error("没有解出任何音频样本");
  if (totalSeconds > 0 && written < totalSeconds * rate * 0.97) {
    const error = new Error(
      `解码被截断：声明 ${totalSeconds.toFixed(1)}s，实际只解出 ${(written / rate).toFixed(1)}s`
    );
    error.code = "DECODE_TRUNCATED";
    throw error;
  }
  return accumulator.finish();
}

// src/pluginfs.js
function pluginDirOf(ctx) {
  const raw = String(ctx?.descriptor?.directory ?? "").trim();
  return raw.replace(/[\\/]+$/, "");
}
function absInPlugin(ctx, relPath) {
  const base = pluginDirOf(ctx);
  const rel = String(relPath || "").replace(/^[\\/]+/, "");
  if (!base) return rel;
  const sep = base.includes("\\") ? "\\" : "/";
  return rel ? `${base}${sep}${rel.replace(/\//g, sep)}` : base;
}
async function readBytes(ctx, target, options = {}) {
  try {
    const res = await ctx.fs.readFileBytes(target, options);
    if (!res || res.ok === false) {
      return { ok: false, reason: res?.error?.message || res?.error || "读取失败" };
    }
    return {
      ok: true,
      size: Number(res.size ?? 0),
      data: res.data,
      bytesRead: Number(res.bytesRead ?? 0),
      truncated: Boolean(res.truncated)
    };
  } catch (error) {
    return { ok: false, reason: error?.message || String(error) };
  }
}
async function fileSize(ctx, target) {
  if (target && typeof target === "object") {
    try {
      const stat = await ctx.fs.stat(target);
      return Number(stat?.size ?? 0);
    } catch {
      return 0;
    }
  }
  const res = await readBytes(ctx, target, { length: 1 });
  return res.ok ? res.size : 0;
}
async function readText(ctx, absPath, options = {}) {
  try {
    const res = await ctx.fs.readTextFile(absPath, { maxBytes: 64 * 1024, ...options });
    if (!res || res.ok === false) return "";
    return String(res.content ?? "");
  } catch {
    return "";
  }
}
async function probeExecutable(ctx, relPath) {
  const abs = absInPlugin(ctx, relPath);
  const res = await readBytes(ctx, abs, { length: 4 });
  if (!res.ok) return { ok: false, abs, reason: res.reason || "文件不存在或无法读取" };
  const size = res.size;
  if (!size) return { ok: false, abs, reason: "文件为空" };
  const head = toBytes(res.data);
  if (head && head.length >= 2) {
    const isPE = head[0] === 77 && head[1] === 90;
    const isElf = head[0] === 127 && head[1] === 69 && head[2] === 76 && head[3] === 70;
    if (!isPE && !isElf) {
      return { ok: false, abs, size, reason: "文件头不是可执行格式，可能只是占位文件" };
    }
  }
  return { ok: true, abs, size };
}
function toBytes(data3) {
  if (!data3) return null;
  if (data3 instanceof Uint8Array) return data3;
  if (data3 instanceof ArrayBuffer) return new Uint8Array(data3);
  if (ArrayBuffer.isView(data3)) return new Uint8Array(data3.buffer, data3.byteOffset, data3.byteLength);
  if (Array.isArray(data3)) return Uint8Array.from(data3);
  return null;
}

// src/pcm.js
var PCM_RATE = 96e3;
var CHUNK_SAMPLES = 2 * 1024 * 1024;
var POLL_MS = 200;
var STABLE_FALLBACK_MS = 3e3;
var MIN_BYTES = 4096;
function reporter(onProgress) {
  let last = -1;
  return (pct, text) => {
    if (!onProgress) return;
    if (text) {
      onProgress(text);
      return;
    }
    const v = Math.min(99, Math.max(0, Math.round(pct)));
    if (v !== last && (last < 0 || v - last >= 5 || v >= 99)) {
      last = v;
      onProgress(`正在解码 ${v}%`);
    }
  };
}
async function decodeToPcm({
  ctx,
  ffmpegPath,
  privateAbs,
  inputPath,
  expectedSeconds = 0,
  maxSeconds,
  timeoutMs,
  slot = 0,
  onProgress,
  signal = null
}) {
  const rel = slot ? `pcm-analysis-${slot}.raw` : "pcm-analysis.raw";
  const abs = `${privateAbs}/${rel}`;
  const progRel = slot ? `pcm-progress-${slot}.txt` : "pcm-progress.txt";
  const progAbs = absInPlugin(ctx, progRel);
  const cap = Math.max(1, Math.round(maxSeconds));
  const token = `EDM_RUN=${Date.now().toString(36)}`;
  await Promise.resolve(
    ctx.fs.writeFile(progRel, new TextEncoder().encode(`${token}
`), { overwrite: true })
  ).catch(() => {
  });
  const report = reporter(onProgress);
  report(0, "正在解码音频…");
  const args = [
    "-y",
    "-hide_banner",
    "-v",
    "error",
    // 只有已知时长超过安全上限才截断；正常歌曲就是整首
    ...expectedSeconds > cap ? ["-t", String(cap)] : [],
    "-i",
    inputPath,
    "-ac",
    "1",
    "-ar",
    String(PCM_RATE),
    "-progress",
    progRel,
    "-nostats",
    "-f",
    "s16le",
    abs
  ];
  let launched = false;
  let pid = 0;
  try {
    const res = await ctx.process.launch({ executable: ffmpegPath, args });
    launched = !(res && res.ok === false);
    pid = Number(res?.pid || 0);
    if (!launched) console.warn("[echo-download] 启动 ffmpeg 失败", res?.error);
  } catch (error) {
    console.warn("[echo-download] 启动 ffmpeg 失败", error?.message || error);
  }
  if (!launched) throw new Error("解码失败：无法启动 ffmpeg");
  const abortErr = () => {
    const error = new Error("分析已取消");
    error.code = "ABORTED";
    return error;
  };
  const kill = () => {
    try {
      if (pid && ctx.process?.terminate) void Promise.resolve(ctx.process.terminate(pid)).catch(() => {
      });
    } catch {
    }
  };
  const onAbort = () => kill();
  if (signal) {
    if (signal.aborted) {
      kill();
      throw abortErr();
    }
    signal.addEventListener?.("abort", onAbort);
  }
  const expectedBytes = expectedSeconds > 0 ? Math.min(expectedSeconds, cap) * PCM_RATE * 2 : 0;
  const started = Date.now();
  let size = 0;
  let done = false;
  let stableSince = 0;
  let lastSize = -1;
  try {
    while (Date.now() - started < timeoutMs) {
      if (signal?.aborted) {
        kill();
        throw abortErr();
      }
      size = await fileSize(ctx, abs);
      const text = await readText(ctx, progAbs, { maxBytes: 64 * 1024 });
      const fresh = text && !text.includes(token);
      if (fresh && /progress=end/.test(text)) {
        done = true;
        break;
      }
      if (fresh) {
        const times = [...text.matchAll(/out_time_us=(\d+)/g)];
        if (times.length) {
          const seconds = Number(times[times.length - 1][1]) / 1e6;
          if (expectedSeconds > 0) report(seconds / Math.min(expectedSeconds, cap) * 100);
          else if (seconds > 0) report(0, `正在解码 ${seconds.toFixed(0)} 秒…`);
        }
      } else if (size > 0) {
        if (size === lastSize) {
          if (!stableSince) stableSince = Date.now();
          if (Date.now() - stableSince > STABLE_FALLBACK_MS) {
            console.warn("[echo-download] 没有 progress 输出，按大小稳定判定解码结束");
            done = true;
            break;
          }
        } else {
          lastSize = size;
          stableSince = 0;
        }
        if (expectedBytes) report(size / expectedBytes * 100);
      }
      await new Promise((r) => setTimeout(r, POLL_MS));
    }
  } finally {
    signal?.removeEventListener?.("abort", onAbort);
  }
  if (signal?.aborted) throw abortErr();
  if (!done) console.warn("[echo-download] 解码等待超时，按已有数据继续");
  if (!size || size < MIN_BYTES) throw new Error("解码结果为空，可能是音源无法读取");
  return { abs, size, sampleRate: PCM_RATE, samples: Math.floor(size / 2) };
}
async function spectrogramOf({ ctx, pcm, columns, fftSize, onProgress, signal = null }) {
  const abortErr = () => {
    const error = new Error("分析已取消");
    error.code = "ABORTED";
    return error;
  };
  const accumulator = createSpectrogramAccumulator({
    columns,
    fftSize,
    sampleRate: pcm.sampleRate,
    totalSamples: pcm.samples
  });
  const chunkBytes = CHUNK_SAMPLES * 2;
  let scratch = new Float32Array(CHUNK_SAMPLES);
  let offset = 0;
  let lastReport = 0;
  while (offset < pcm.size) {
    if (signal?.aborted) throw abortErr();
    const length2 = Math.min(chunkBytes, pcm.size - offset);
    const res = await readBytes(ctx, pcm.abs, { offset, length: length2 });
    if (!res.ok) throw new Error(`读取 PCM 失败：${res.reason}`);
    const bytes = toBytes(res.data);
    if (!bytes || !bytes.length) break;
    const even = bytes.length - bytes.length % 2;
    scratch = pcm16ToFloat(bytes.subarray(0, even), scratch);
    accumulator.push(scratch, Math.floor(offset / 2));
    offset += even;
    const pct = Math.round(offset / pcm.size * 100);
    if (pct - lastReport >= 10) {
      lastReport = pct;
      onProgress?.(`正在计算频谱 ${Math.min(99, pct)}%`);
    }
  }
  if (signal?.aborted) throw abortErr();
  return accumulator.finish();
}
async function privateTarget(ctx, directories) {
  const priv = await ctx.fs.getPrivateDirectory({ kind: "cache" });
  return { privateAbs: directories.absolutePathOf(priv, "") };
}

// src/screening.js
var STEP_HZ = 100;
function profileOf(spec) {
  const { db, bins, columns, binHz } = spec;
  const pts = [];
  for (let hz = 0; hz < binHz * bins; hz += STEP_HZ) {
    const lo = Math.floor(hz / binHz);
    const hi = Math.min(bins - 1, Math.ceil((hz + STEP_HZ) / binHz) - 1);
    if (hi < lo) continue;
    const perColumn = new Float32Array(columns);
    for (let c = 0; c < columns; c += 1) {
      let peak = -Infinity;
      const base = c * bins;
      for (let k = lo; k <= hi; k += 1) {
        const v = db[base + k] - spec.refDb;
        if (v > peak) peak = v;
      }
      perColumn[c] = peak;
    }
    perColumn.sort();
    pts.push({ hz, db: perColumn[Math.floor(columns * 0.9)] });
  }
  return pts;
}
function median(pts, fromHz, toHz) {
  const list = [];
  for (const p of pts) if (p.hz >= fromHz && p.hz <= toHz) list.push(p.db);
  if (!list.length) return -Infinity;
  list.sort((a, b) => a - b);
  return list[Math.floor(list.length / 2)];
}
function screenSpectrum(spec, declared = null) {
  const pts = profileOf(spec);
  const nyquist = spec.binHz * spec.bins;
  const limit = Math.min(nyquist, 48e3);
  let cutoffHz = 0;
  let dropDb = 0;
  for (let hz = 1e4; hz <= Math.min(24500, limit - 1e3); hz += STEP_HZ) {
    const drop = median(pts, hz - 800, hz - 200) - median(pts, hz + 200, hz + 1e3);
    if (drop > dropDb) {
      dropDb = drop;
      cutoffHz = hz;
    }
  }
  const cliff = dropDb >= 20;
  const declaredRate = Number(declared?.sampleRate || 0);
  const highBand = median(pts, Math.max(24e3, limit * 0.5), limit);
  let verdict = "inconclusive";
  let note = "";
  if (cliff && cutoffHz < 19500) {
    verdict = "lossy";
    note = `在 ${(cutoffHz / 1e3).toFixed(1)}kHz 出现 ${dropDb.toFixed(0)}dB 陡降，符合有损编码带宽。`;
  } else if (cliff && declaredRate >= 88e3) {
    verdict = "upsampled";
    note = `声明 ${(declaredRate / 1e3).toFixed(1)}kHz，但 ${(cutoffHz / 1e3).toFixed(1)}kHz 以上断了——疑似上采样。`;
  } else if (cliff) {
    verdict = "expected";
    note = declaredRate ? `在 ${(cutoffHz / 1e3).toFixed(1)}kHz 截止，与声明的 ${(declaredRate / 1e3).toFixed(1)}kHz 相符。` : `在 ${(cutoffHz / 1e3).toFixed(1)}kHz 截止，属 CD/48k 级带宽。`;
  } else if (declaredRate >= 88e3) {
    verdict = "clean";
    note = "高频延伸到 Nyquist 附近，未见人工截止。";
  } else if (declaredRate > 0) {
    verdict = "expected";
    note = "未见陡降，属自然滚降，与声明带宽不矛盾。";
  } else if (highBand > -45) {
    verdict = "clean";
    note = "高频延伸自然，未见人工截止。";
  } else {
    verdict = "inconclusive";
    note = "高频本就很少（安静录音或老母带常见），无法据此判断来源。";
  }
  return { verdict, cutoffHz: cliff ? cutoffHz : 0, dropDb: cliff ? dropDb : 0, note };
}
var VERDICT_LABEL = {
  clean: "高频完整",
  expected: "符合声明",
  upsampled: "疑似上采样",
  lossy: "疑似有损转码",
  inconclusive: "无法判断"
};
var VERDICT_TONE = {
  clean: "ok",
  expected: "ok",
  upsampled: "danger",
  lossy: "danger",
  inconclusive: "mute"
};

// src/render.js
function defaultCanvasFactory() {
  if (typeof document === "undefined") return null;
  return (w, h2) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h2;
    return c;
  };
}
var STOPS = [
  [0, 10, 8, 28],
  [0.18, 46, 12, 78],
  [0.36, 96, 22, 104],
  [0.54, 158, 42, 92],
  [0.7, 214, 88, 56],
  [0.84, 246, 150, 40],
  [0.94, 252, 216, 120],
  [1, 255, 252, 232]
];
var LUT = (() => {
  const size = 256;
  const table = new Uint8Array(size * 3);
  for (let i = 0; i < size; i += 1) {
    const t2 = i / (size - 1);
    let a = STOPS[0];
    let b = STOPS[STOPS.length - 1];
    for (let s = 0; s < STOPS.length - 1; s += 1) {
      if (t2 >= STOPS[s][0] && t2 <= STOPS[s + 1][0]) {
        a = STOPS[s];
        b = STOPS[s + 1];
        break;
      }
    }
    const span = b[0] - a[0] || 1;
    const k = (t2 - a[0]) / span;
    table[i * 3] = Math.round(a[1] + (b[1] - a[1]) * k);
    table[i * 3 + 1] = Math.round(a[2] + (b[2] - a[2]) * k);
    table[i * 3 + 2] = Math.round(a[3] + (b[3] - a[3]) * k);
  }
  return table;
})();
function colorAt(t2) {
  const i = Math.max(0, Math.min(255, Math.round(t2 * 255)));
  return [LUT[i * 3], LUT[i * 3 + 1], LUT[i * 3 + 2]];
}
function rasterize(spec, w, h2, refDb, freqMax) {
  const out = new Uint8ClampedArray(w * h2 * 4);
  if (!spec?.bins || !spec?.columns) return out;
  const floor = spec.floorDb;
  const span = -floor || 1;
  for (let py = 0; py < h2; py += 1) {
    const freq = (1 - (py + 0.5) / h2) * freqMax;
    let bin = Math.round(freq / spec.binHz);
    if (bin < 0) bin = 0;
    if (bin >= spec.bins) bin = spec.bins - 1;
    for (let px = 0; px < w; px += 1) {
      const col = Math.min(spec.columns - 1, Math.floor(px / w * spec.columns));
      const db = spec.db[col * spec.bins + bin] - refDb;
      let t2 = (db - floor) / span;
      t2 = t2 < 0 ? 0 : t2 > 1 ? 1 : t2;
      const [r, g, b] = colorAt(t2);
      const o = (py * w + px) * 4;
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = 255;
    }
  }
  return out;
}
function paintPanel(ctx, spec, x, y, w, h2, refDb, freqMax) {
  if (!spec?.bins || !spec?.columns) return;
  const img = ctx.createImageData(w, h2);
  img.data.set(rasterize(spec, w, h2, refDb, freqMax));
  ctx.putImageData(img, x, y);
}
function drawGrid(ctx, x, y, w, h2, freqMax, seconds) {
  const marks = [0, 5e3, 1e4, 15e3, 2e4, 24e3, 3e4, 4e4, 48e3].filter(
    (f) => f <= freqMax * 1.0001
  );
  ctx.save();
  ctx.font = "10px ui-monospace, monospace";
  ctx.textBaseline = "middle";
  for (const f of marks) {
    const py = y + h2 - f / freqMax * h2;
    ctx.strokeStyle = f === 22050 || f === 24e3 ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.13)";
    ctx.beginPath();
    ctx.moveTo(x, py + 0.5);
    ctx.lineTo(x + w, py + 0.5);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillText(f >= 1e3 ? `${(f / 1e3).toFixed(f % 1e3 ? 1 : 0)}k` : "0", x + w + 6, py);
  }
  const tMarks = 4;
  for (let i = 0; i <= tMarks; i += 1) {
    const px = x + w * i / tMarks;
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.beginPath();
    ctx.moveTo(px + 0.5, y);
    ctx.lineTo(px + 0.5, y + h2);
    ctx.stroke();
    if (i < tMarks) {
      ctx.fillStyle = "rgba(255,255,255,0.42)";
      ctx.fillText(`${Math.round(seconds * i / tMarks)}s`, px + 4, y + h2 + 10);
    }
  }
  ctx.restore();
}
function renderSpectrum(panels, options = {}) {
  const factory = options.canvasFactory || defaultCanvasFactory();
  if (!factory) return "";
  const list = (panels || []).filter((p) => p?.spec?.bins);
  if (!list.length) return "";
  const width = options.width ?? 1e3;
  const marginLeft = 10;
  const marginRight = 56;
  const plotWidth = width - marginLeft - marginRight;
  const headerHeight = options.headerHeight ?? 72;
  const panelHeight = options.panelHeight ?? (list.length > 1 ? 190 : 400);
  const gap = 34;
  const legendHeight = 30;
  const totalHeight = headerHeight + list.length * panelHeight + (list.length - 1) * gap + gap + legendHeight;
  const canvas = factory(width, totalHeight);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0b0b12";
  ctx.fillRect(0, 0, width, totalHeight);
  const freqMax = options.freqMax ?? Math.min(48e3, list[0].spec.sampleRate / 2);
  const refDb = Number.isFinite(options.refDb) ? options.refDb : Math.max(...list.map((p) => p.spec.peak));
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.font = "14px system-ui, sans-serif";
  ctx.fillText(options.title || "频谱", marginLeft, 24);
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillText(options.subtitle || `0–${(freqMax / 1e3).toFixed(0)}kHz · 相对峰值 dB`, marginLeft, 46);
  list.forEach((panel, index) => {
    const y = headerHeight + index * (panelHeight + gap);
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    const label = panel.label || `#${index + 1}`;
    ctx.fillText(label, marginLeft, y - 12);
    if (panel.sub) {
      const labelWidth = ctx.measureText(label).width;
      ctx.font = "10px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.fillText(panel.sub, marginLeft + labelWidth + 12, y - 12);
    }
    paintPanel(ctx, panel.spec, marginLeft, y, plotWidth, panelHeight, refDb, freqMax);
    drawGrid(ctx, marginLeft, y, plotWidth, panelHeight, freqMax, panel.spec.seconds);
  });
  const legendY = totalHeight - legendHeight + 6;
  const legendW = 180;
  for (let i = 0; i < legendW; i += 1) {
    const t2 = i / (legendW - 1);
    const [r, g, b] = colorAt(t2);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(marginLeft + i, legendY, 1, 8);
  }
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = "10px ui-monospace, monospace";
  const floor = list[0].spec.floorDb;
  ctx.fillText(`${floor} dB`, marginLeft, legendY + 22);
  ctx.fillText("0 dB（峰值）", marginLeft + legendW - 62, legendY + 22);
  try {
    return canvas.toDataURL("image/png");
  } catch {
    return "";
  }
}

// src/util.js
function formatBytes(n) {
  const v = Number(n || 0);
  if (!v) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let x = v;
  while (x >= 1024 && i < units.length - 1) {
    x /= 1024;
    i += 1;
  }
  return `${x.toFixed(x >= 100 || i === 0 ? 0 : 1)} ${units[i]}`;
}
function formatDuration(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

// src/analyzer.js
var FFT_SIZE = 4096;
var COLUMNS = 640;
var MAX_SECONDS = 900;
var DECODE_TIMEOUT_MS = 3e5;
var CACHE_LIMIT = 4;
var HEADER_BYTES = 8192;
var BANDS = [
  { f: 1e3, w: 640, label: "1k" },
  { f: 2e3, w: 1200, label: "2k" },
  { f: 4e3, w: 2400, label: "4k" },
  { f: 8e3, w: 4e3, label: "8k" },
  { f: 12e3, w: 3e3, label: "12k" },
  { f: 14e3, w: 3e3, label: "14k" },
  { f: 16e3, w: 3e3, label: "16k" },
  { f: 18e3, w: 3e3, label: "18k" },
  { f: 2e4, w: 3e3, label: "20k" }
];
var Analyzer = class {
  constructor({ ctx, ffmpeg, canvasFactory, maxSeconds, timeoutMs, columns } = {}) {
    this.ctx = ctx;
    this.ffmpeg = ffmpeg;
    this.canvasFactory = canvasFactory || null;
    this.columns = Number(columns) > 0 ? Number(columns) : COLUMNS;
    this.maxSeconds = Number(maxSeconds) > 0 ? Number(maxSeconds) : MAX_SECONDS;
    this.decodeTimeoutMs = Number(timeoutMs) > 0 ? Number(timeoutMs) : DECODE_TIMEOUT_MS;
    this.running = false;
    this.cache = /* @__PURE__ */ new Map();
  }
  cacheGet(key) {
    const hit = this.cache.get(key);
    if (!hit) return null;
    this.cache.delete(key);
    this.cache.set(key, hit);
    return hit;
  }
  cachePut(key, value) {
    this.cache.set(key, value);
    while (this.cache.size > CACHE_LIMIT) {
      this.cache.delete(this.cache.keys().next().value);
    }
  }
  /** 需要 ffmpeg 时才报错；flac/wav/mp3 走内置解码，不依赖它 */
  requireFfmpeg() {
    if (this.ffmpeg.relPath) return this.ffmpeg.relPath;
    const error = new Error(
      "这个格式需要 ffmpeg 解码。flac / wav / mp3 已内置解码，无需安装。"
    );
    error.code = "FFMPEG_MISSING";
    throw error;
  }
  /** 内置解码：不经过 ffmpeg，也不落 PCM 中间文件 */
  async streamBuiltin(file, onProgress, signal = null) {
    const size = await fileSize(this.ctx, file.path);
    return decodeBuiltin({
      signal,
      ext: file.ext,
      size,
      expectedSeconds: Number(file.duration || 0),
      onProgress,
      readChunk: async (offset, length2) => {
        const res = await readBytes(this.ctx, file.path, { offset, length: length2, maxBytes: length2 });
        if (!res.ok) throw new Error(`读取文件失败：${res.reason}`);
        return toBytes(res.data);
      },
      createAccumulator: (totalSamples3, sampleRate2) => createSpectrogramAccumulator({
        columns: this.columns,
        fftSize: FFT_SIZE,
        sampleRate: sampleRate2,
        totalSamples: totalSamples3
      })
    });
  }
  async decode(path, onProgress, expectedSeconds = 0, slot = 0, signal = null) {
    this.requireFfmpeg();
    const { privateAbs } = await privateTarget(this.ctx, {
      absolutePathOf: (dir, rel) => this.absoluteOf(dir, rel)
    });
    if (!privateAbs) throw new Error("无法解析私有目录路径");
    return decodeToPcm({
      ctx: this.ctx,
      ffmpegPath: this.ffmpeg.relPath,
      privateAbs,
      inputPath: path,
      expectedSeconds,
      maxSeconds: this.maxSeconds,
      timeoutMs: this.decodeTimeoutMs,
      slot,
      onProgress,
      signal
    });
  }
  absoluteOf(dir, rel) {
    const base = String(dir?.displayPath || "").replace(/[\\/]+$/, "");
    if (!base) return "";
    return rel ? `${base}\\${String(rel).replace(/\//g, "\\")}` : base;
  }
  async stream(pcm, onProgress, signal = null) {
    return spectrogramOf({
      ctx: this.ctx,
      pcm,
      columns: this.columns,
      fftSize: FFT_SIZE,
      onProgress,
      signal
    });
  }
  /** 读文件头拿声明规格 */
  async header(path) {
    const res = await readBytes(this.ctx, path, { maxBytes: HEADER_BYTES });
    if (!res.ok) return null;
    const bytes = toBytes(res.data);
    return bytes ? parseAudioHeader(bytes) : null;
  }
  /** 解码 + 计算；命中缓存时连解码都跳过（键 = 路径 + 源文件字节数） */
  /** 兜底：调用方可能只给 path，扩展名从路径推 */
  extOf(file) {
    const direct = String(file?.ext || "").toLowerCase();
    if (direct) return direct;
    const m = String(file?.path || "").match(/\.[^.\\/]+$/);
    return m ? m[0].toLowerCase() : "";
  }
  async measure(file, onProgress, options = {}) {
    const signal = options.signal || null;
    if (signal?.aborted) {
      const error = new Error("分析已取消");
      error.code = "ABORTED";
      throw error;
    }
    const ext = this.extOf(file);
    const size = await fileSize(this.ctx, file.path);
    if (!size) throw new Error(`文件不可读：${file.label || file.path}`);
    const key = `${file.path}|${size}`;
    const hit = this.cacheGet(key);
    if (hit) return { ...hit, cacheHit: true };
    const spec = canDecodeBuiltin(ext) ? await this.streamBuiltin({ ...file, ext }, onProgress, signal) : await this.stream(await this.decode(file.path, onProgress, 0, 0, signal), onProgress, signal);
    if (signal?.aborted) {
      const error = new Error("分析已取消");
      error.code = "ABORTED";
      throw error;
    }
    const declared = await this.header(file.path);
    const entry = {
      spec,
      size,
      summary: summarize(spec),
      bands: BANDS.map((b) => ({ ...b, db: bandLevel(spec, b.f, b.w) })),
      declared,
      declaredText: describeDeclared(declared),
      screening: screenSpectrum(spec, declared)
    };
    this.cachePut(key, entry);
    return { ...entry, cacheHit: false };
  }
  /** 单文件核验：返回数据 + 图 */
  async analyze(file, onProgress, options = {}) {
    if (this.running) throw new Error("上一个分析还没结束");
    this.running = true;
    try {
      const data3 = await this.measure(file, onProgress, options);
      const label = file.label || "本地文件";
      const imageUrl = renderSpectrum(
        [
          {
            spec: data3.spec,
            label,
            sub: `${formatBytes(data3.size)}${data3.declaredText ? ` · ${data3.declaredText}` : ""} · 带宽 ${(data3.summary.bandwidth / 1e3).toFixed(1)}kHz`
          }
        ],
        {
          title: "频谱",
          subtitle: `0–${Math.round(Math.min(48e3, data3.spec.sampleRate / 2) / 1e3)}kHz · ${Math.round(
            data3.spec.seconds
          )}s · 相对峰值 dB`,
          canvasFactory: this.canvasFactory
        }
      );
      return {
        file,
        imageUrl,
        bands: data3.bands,
        summary: data3.summary,
        declared: data3.declared,
        declaredText: data3.declaredText,
        screening: data3.screening,
        spectro: data3.spec,
        seconds: data3.spec.seconds,
        cacheHit: data3.cacheHit
      };
    } finally {
      this.running = false;
    }
  }
  /**
   * 多文件对比：同一频率轴、同一 dB 基准，默认按整段 RMS 对齐响度。
   * 解码并行（各自独立 PCM 槽位），FFT 串行（CPU 密集）。
   */
  async compare(files, onProgress, options = {}) {
    if (this.running) throw new Error("上一个分析还没结束");
    const list = (files || []).filter((f) => f && f.path);
    if (list.length < 2) throw new Error("至少选择两个文件才能对比");
    this.running = true;
    try {
      const missing = [];
      const items = [];
      for (const file of list.slice(0, 6)) {
        const size = await fileSize(this.ctx, file.path);
        if (!size) throw new Error(`文件不可读：${file.label || file.path}`);
        const hit = this.cacheGet(`${file.path}|${size}`);
        if (hit) items.push({ file, size, data: hit });
        else {
          missing.push({ file, size });
          items.push({ file, size, data: null });
        }
      }
      if (missing.length) {
        onProgress?.(`解码 ${missing.length} 个文件…`);
        for (const m of missing) m.ext = this.extOf(m.file);
        const builtin = missing.filter((m) => canDecodeBuiltin(m.ext));
        const viaFfmpeg = missing.filter((m) => !canDecodeBuiltin(m.ext));
        if (viaFfmpeg.length) this.requireFfmpeg();
        const signal = options.signal || null;
        const pcms = await Promise.all(
          viaFfmpeg.map((m, i) => this.decode(m.file.path, null, 0, i, signal))
        );
        const builtinSpecs = await Promise.all(
          builtin.map((m) => this.streamBuiltin(m.file, null, signal))
        );
        for (let i = 0; i < missing.length; i += 1) {
          onProgress?.(`分析 ${i + 1}/${missing.length}：${missing[i].file.label || ""}`);
          if (options.signal?.aborted) {
            const error = new Error("分析已取消");
            error.code = "ABORTED";
            throw error;
          }
          const spec = canDecodeBuiltin(missing[i].ext) ? builtinSpecs[builtin.indexOf(missing[i])] : await this.stream(pcms[viaFfmpeg.indexOf(missing[i])], null, options.signal || null);
          const declared = await this.header(missing[i].file.path);
          this.cachePut(`${missing[i].file.path}|${missing[i].size}`, {
            spec,
            size: missing[i].size,
            summary: summarize(spec),
            bands: BANDS.map((b) => ({ ...b, db: bandLevel(spec, b.f, b.w) })),
            declared,
            declaredText: describeDeclared(declared),
            screening: screenSpectrum(spec, declared)
          });
          const slot = items.find((it) => it.file === missing[i].file);
          if (slot) slot.data = this.cacheGet(`${missing[i].file.path}|${missing[i].size}`);
        }
      }
      const ready = items.map((it) => it.data);
      if (ready.some((d) => !d)) throw new Error("有文件未能完成分析");
      const sharedPeak = Math.max(...ready.map((d) => d.spec.peak));
      const maxRms = Math.max(...ready.map((d) => d.spec.rmsDb));
      const align = options.alignLoudness !== false;
      const panels = ready.map((data3, i) => {
        const spec = { ...data3.spec };
        const shift = align ? Math.max(0, maxRms - spec.rmsDb) : 0;
        spec.refDb = sharedPeak - shift;
        const summaryAligned = summarize(spec);
        const file = list[i];
        return {
          spec,
          label: file.label || `文件 ${i + 1}`,
          sub: `${formatBytes(data3.size)}${data3.declaredText ? ` · ${data3.declaredText}` : ""} · 带宽 ${(summaryAligned.bandwidth / 1e3).toFixed(1)}kHz`,
          summary: summaryAligned,
          data: data3,
          file,
          shift
        };
      });
      const imageUrl = renderSpectrum(panels, {
        title: "多文件对比",
        freqMax: Math.min(48e3, Math.max(...panels.map((p) => p.spec.sampleRate / 2))),
        subtitle: align ? "同一频率轴、同一 dB 基准；已按响度对齐（RMS 差已补偿）" : "同一频率轴、同一 dB 基准；未做响度对齐",
        panelHeight: 190,
        canvasFactory: this.canvasFactory,
        refDb: sharedPeak
      });
      return {
        imageUrl,
        sharedPeak,
        alignLoudness: align,
        versions: panels.map((p) => ({
          label: p.label,
          path: p.file?.path || "",
          bytes: p.data.size,
          declaredText: p.data.declaredText,
          screening: p.data.screening,
          rmsDb: p.data.spec.rmsDb,
          loudnessShift: p.shift,
          bandwidth: p.summary.bandwidth,
          tilt: p.summary.tilt,
          bands: p.summary.bands
        }))
      };
    } finally {
      this.running = false;
    }
  }
};

// src/library.js
var import_tiny_pinyin = __toESM(require_dist(), 1);
function pinyinOf(text) {
  const raw = String(text || "");
  if (!raw || !import_tiny_pinyin.isSupported || !(0, import_tiny_pinyin.isSupported)()) return { full: "", abbr: "" };
  try {
    const parts = (0, import_tiny_pinyin.parse)(raw).filter((p) => p && p.target);
    const full = parts.map((p) => String(p.target).toLowerCase()).join("");
    const abbr = parts.map((p) => String(p.target)[0].toLowerCase()).join("");
    return { full, abbr };
  } catch {
    return { full: "", abbr: "" };
  }
}
function searchTextOf(track) {
  const m = track.matched || {};
  const fields = [track.title, track.artist, track.album, track.name, m.title, m.artist, m.album].filter(Boolean);
  const extra = [];
  for (const f of fields) {
    const py = pinyinOf(f);
    if (py.full) extra.push(py.full);
    if (py.abbr) extra.push(py.abbr);
  }
  return `${fields.join(" ")} ${extra.join(" ")}`.toLowerCase();
}
function trackKey(filePath) {
  let h2 = 2166136261;
  const s = String(filePath || "").toLowerCase();
  for (let i = 0; i < s.length; i += 1) {
    h2 ^= s.charCodeAt(i);
    h2 = Math.imul(h2, 16777619);
  }
  return `local:${(h2 >>> 0).toString(36)}`;
}
var AUDIO_EXT = /\.(flac|wav|mp3|m4a|aac|ogg|opus|ape|wma|aiff?)$/i;
function baseName(p) {
  const parts = String(p).split(/[\\/]/);
  return parts[parts.length - 1] || p;
}
function stripExt(name) {
  return name.replace(/\.[^.]+$/, "");
}
function guessFromName(name) {
  const base = stripExt(name);
  const m = base.match(/^\s*(.+?)\s+[-–—]\s+(.+?)\s*$/);
  if (m) return { artist: m[1].trim(), title: m[2].trim() };
  return { artist: "", title: base };
}
var Library = class {
  constructor(ctx) {
    this.ctx = ctx;
    this.folders = [];
    this.tracks = [];
    this.byKey = /* @__PURE__ */ new Map();
  }
  async load() {
    try {
      const saved = await this.ctx.storage.get("library.v1");
      if (saved && Array.isArray(saved.tracks)) {
        this.folders = Array.isArray(saved.folders) ? saved.folders : [];
        this.tracks = saved.tracks;
        for (const t2 of this.tracks) if (!t2.search) t2.search = searchTextOf(t2);
        this.reindex();
      }
    } catch (error) {
      console.warn("[echo-inspector] 读取曲库失败", error?.message || error);
    }
    return this.tracks;
  }
  async save() {
    try {
      await this.ctx.storage.set("library.v1", { folders: this.folders, tracks: this.tracks });
    } catch (error) {
      console.warn("[echo-inspector] 保存曲库失败", error?.message || error);
    }
  }
  reindex() {
    this.byKey = new Map(this.tracks.map((t2) => [t2.key, t2]));
  }
  get(key) {
    return this.byKey.get(key) || null;
  }
  /** 写入在线匹配结果（歌手/专辑/封面/歌词），并刷新检索串与索引 */
  setMatched(key, matched) {
    const track = this.byKey.get(key);
    if (!track) return null;
    track.matched = matched || null;
    track.search = searchTextOf(track);
    return track;
  }
  /** 扫描一个目录并合并进曲库；返回本次新增/更新数量 */
  async scanFolder(folderPath, onProgress) {
    const res = await this.ctx.fs.listFiles(folderPath, {
      recursive: true,
      maxDepth: 8,
      kinds: ["audio"],
      limit: 5e3
    });
    const files = (res?.files || []).filter((f) => {
      const p = f.path || f.relativePath || "";
      return p && AUDIO_EXT.test(p);
    });
    const tracks = [];
    const total2 = files.length;
    let done = 0;
    const previousMatched = new Map(this.tracks.map((t2) => [t2.key, t2.matched || null]));
    const queue = [...files];
    const worker = async () => {
      while (queue.length) {
        const file = queue.shift();
        const path = file.path || file.relativePath;
        const name = baseName(path);
        let meta = null;
        try {
          meta = await this.ctx.fs.readAudioMetadata(path);
        } catch {
          meta = null;
        }
        const guess = guessFromName(name);
        const key = trackKey(path);
        tracks.push({
          key,
          path,
          name,
          title: meta?.title || guess.title || name,
          artist: meta?.artist || guess.artist || "",
          album: meta?.album || "",
          year: meta?.year || 0,
          trackNo: meta?.track || 0,
          genre: meta?.genre || "",
          duration: Number(meta?.duration || 0),
          size: Number(file.size || 0),
          ext: (name.match(/(\.[^.]+)$/)?.[1] || "").toLowerCase(),
          folder: path.replace(/[\\/][^\\/]+$/, ""),
          hasTag: Boolean(meta?.title || meta?.artist),
          matched: previousMatched.get(key) || null
        });
        done += 1;
        if (onProgress && (done % 10 === 0 || done === total2)) onProgress(`读取标签 ${done}/${total2}`);
      }
    };
    await Promise.all(Array.from({ length: Math.min(6, Math.max(1, total2)) }, worker));
    if (!this.folders.includes(folderPath)) this.folders.push(folderPath);
    for (const t2 of tracks) t2.search = searchTextOf(t2);
    this.tracks = tracks;
    this.reindex();
    await this.save();
    return { total: tracks.length, folder: folderPath };
  }
  /** 搜索 + 排序（默认专辑/曲序，其次标题） */
  query({ keyword = "", sort = "default" } = {}) {
    const kw = String(keyword || "").trim().toLowerCase();
    let list = this.tracks;
    if (kw) {
      const compact = kw.replace(/\s+/g, "");
      list = list.filter((t2) => {
        const hay = t2.search || searchTextOf(t2);
        return hay.includes(kw) || compact && hay.replace(/\s+/g, "").includes(compact);
      });
    }
    const collator = new Intl.Collator("zh-Hans-CN", { numeric: true, sensitivity: "base" });
    const sorted = [...list];
    if (sort === "title") sorted.sort((a, b) => collator.compare(a.title, b.title));
    else if (sort === "artist") sorted.sort((a, b) => collator.compare(a.artist, b.artist) || collator.compare(a.title, b.title));
    else if (sort === "duration") sorted.sort((a, b) => b.duration - a.duration);
    else if (sort === "size") sorted.sort((a, b) => b.size - a.size);
    else
      sorted.sort(
        (a, b) => collator.compare(a.album, b.album) || (a.trackNo || 0) - (b.trackNo || 0) || collator.compare(a.title, b.title)
      );
    return sorted;
  }
};

// src/player.js
var QUEUE_TITLE = "本地音乐";
var urlCache = /* @__PURE__ */ new Map();
function trackToSong(track, audioUrl = "") {
  const m = track?.matched || null;
  return {
    id: track.key,
    hash: track.key,
    originalHash: track.key,
    title: m?.title || track.title,
    name: m?.title || track.title,
    artist: m?.artist || track.artist,
    album: m?.album || track.album,
    albumName: m?.album || track.album,
    duration: Math.round(Number(m?.duration || track.duration || 0)),
    cover: m?.cover || "",
    coverUrl: m?.coverUrl || "",
    audioUrl,
    // 自定义标记：audioSource 解析器据此认领，不依赖 hash 前缀
    source: "local-media",
    filePath: track.path,
    localTrack: true
  };
}
var LocalPlayer = class {
  constructor(ctx, library) {
    this.ctx = ctx;
    this.library = library;
    this.paths = /* @__PURE__ */ new Map();
  }
  async fileUrl(path) {
    if (urlCache.has(path)) return urlCache.get(path);
    const res = await this.ctx.fs.getFileUrl(path);
    if (!res?.ok || !res.url) throw new Error(res?.error?.message || "无法生成可播放地址");
    urlCache.set(path, res.url);
    return res.url;
  }
  /** 把整个列表交给宿主队列，并从第 index 首开始播 */
  async play(tracks, index = 0) {
    if (!tracks.length) throw new Error("列表为空");
    const start = Math.min(Math.max(0, index), tracks.length - 1);
    const songs = [];
    for (const track of tracks) {
      this.paths.set(track.key, track.path);
      const audioUrl = track === tracks[start] ? await this.fileUrl(track.path) : "";
      songs.push(trackToSong(track, audioUrl));
    }
    const player = this.ctx.player;
    if (typeof player?.replaceQueueAndPlay === "function") {
      await player.replaceQueueAndPlay(songs, {
        requestedSong: songs[start],
        queueId: "queue:local-music",
        title: QUEUE_TITLE,
        subtitle: "",
        type: "manual",
        dynamic: false
      });
    } else if (typeof player?.playTrack === "function") {
      await player.playTrack(songs[start]);
    } else {
      throw new Error("宿主没有提供播放接口");
    }
    return songs[start];
  }
  async playOne(track) {
    this.paths.set(track.key, track.path);
    const audioUrl = await this.fileUrl(track.path);
    const song = trackToSong(track, audioUrl);
    const player = this.ctx.player;
    if (typeof player?.playTrack === "function") await player.playTrack(song);
    else await this.play([track], 0);
    return song;
  }
  /** 解析器兜底：宿主任何阶段问到本地曲目都能拿到地址 */
  registerSource() {
    const audioSource = this.ctx.player?.audioSource;
    if (!audioSource?.register) return false;
    audioSource.register({
      id: "echo-local-media",
      position: "before-catalog",
      order: 10,
      match: ({ track }) => Boolean(track?.localTrack || this.paths.has(track?.hash)),
      resolve: async ({ track }) => {
        const path = track?.filePath || this.paths.get(track?.hash);
        if (!path) return null;
        const url = await this.fileUrl(path);
        return { url, urls: [url] };
      }
    });
    return true;
  }
  /** 播放状态快照，用于页面高亮与诊断 */
  snapshot() {
    const player = this.ctx.player;
    return {
      trackId: player?.currentTrackId?.value ?? player?.currentTrackId ?? "",
      isPlaying: Boolean(player?.isPlaying?.value ?? player?.isPlaying),
      state: player?.playbackState?.value ?? player?.playbackState ?? "",
      currentTime: Number(player?.currentTime?.value ?? player?.currentTime ?? 0),
      duration: Number(player?.duration?.value ?? player?.duration ?? 0)
    };
  }
};

// src/ffmpeg.js
var FfmpegLocator = class {
  constructor(ctx) {
    this.ctx = ctx;
    this.relPath = "";
    this.detectReason = "";
  }
  async detect(force = false) {
    if (this.relPath && !force) return this.relPath;
    this.relPath = "";
    const res = await probeExecutable(this.ctx, "bin/ffmpeg.exe");
    if (res.ok) {
      this.relPath = "bin/ffmpeg.exe";
      this.detectReason = "";
      return this.relPath;
    }
    this.detectReason = `bin/ffmpeg.exe 不可用：${res.reason}`;
    return "";
  }
};

// src/match.js
function extractSearchItems(payload) {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  const d = payload.data;
  const candidates = [
    d?.lists,
    d?.list,
    d?.info,
    d?.songs,
    d?.data?.lists,
    d?.data?.list,
    d?.data?.info,
    d?.result?.lists,
    d?.result?.info,
    payload.lists,
    payload.list,
    payload.info,
    payload.songs,
    d
  ];
  for (const list of candidates) {
    if (Array.isArray(list)) return list;
  }
  return [];
}
function pickString(...values) {
  for (const value of values) {
    if (value === void 0 || value === null) continue;
    const text = String(value).trim();
    if (text) return text;
  }
  return "";
}
var isPlainObject = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
var NESTED_KEYS = ["base", "audio_info", "album_info", "info", "trans_param", "rec_song_info", "song", "data"];
function flattenRoots(raw) {
  const roots = [];
  const queue = [raw];
  const seen = /* @__PURE__ */ new Set();
  let guard = 0;
  while (queue.length && guard < 48) {
    const cur = queue.shift();
    guard += 1;
    if (!isPlainObject(cur) || seen.has(cur)) continue;
    seen.add(cur);
    roots.push(cur);
    for (const key of NESTED_KEYS) {
      const value = cur[key];
      if (isPlainObject(value)) queue.push(value);
      else if (Array.isArray(value)) {
        for (const item of value.slice(0, 4)) if (isPlainObject(item)) queue.push(item);
      }
    }
  }
  return roots;
}
function cleanText(value) {
  const text = pickString(value);
  if (!text) return "";
  return text.replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}
function pickRoots(roots, keys) {
  for (const key of keys) {
    for (const root of roots) {
      const text = cleanText(root[key]);
      if (text) return text;
    }
  }
  return "";
}
function numberRoots(roots, keys) {
  for (const key of keys) {
    for (const root of roots) {
      const value = root[key];
      if (value === void 0 || value === null || value === "") continue;
      const n = Number(value);
      if (Number.isFinite(n) && n > 0) return n;
    }
  }
  return 0;
}
function hashOf(roots) {
  const direct = pickRoots(roots, [
    "hash",
    "Hash",
    "hash_128",
    "hash_320",
    "hash_flac",
    "hash_high",
    "FileHash",
    "fileHash",
    "file_hash"
  ]);
  if (/^[0-9a-f]{16,64}$/i.test(direct)) return direct.toLowerCase();
  const goods = [];
  for (const root of roots) {
    const rg = root.relate_goods ?? root.relateGoods;
    if (Array.isArray(rg)) goods.push(...rg);
    else if (isPlainObject(rg)) {
      goods.push(rg);
      for (const value of Object.values(rg)) if (isPlainObject(value)) goods.push(value);
    }
    for (const key of ["HQ", "SQ", "Res"]) if (isPlainObject(root[key])) goods.push(root[key]);
  }
  for (const g of goods) {
    const h2 = pickString(g.hash, g.Hash, g.FileHash, g.file_hash, isPlainObject(g.info) ? pickString(g.info.hash, g.info.Hash) : "");
    if (/^[0-9a-f]{16,64}$/i.test(h2)) return h2.toLowerCase();
  }
  return "";
}
function normalizeCoverUrl(raw) {
  const text = pickString(raw);
  if (!text) return "";
  let url = text.replaceAll("{size}", "400");
  if (url.startsWith("//")) url = `https:${url}`;
  if (/^(https?:|data:)/i.test(url)) return url;
  if (/^[0-9a-f]{32}$/i.test(url)) return `https://imge.kugou.com/stdmusic/400/${url}.jpg`;
  if (url.startsWith("/")) return `https://imge.kugou.com${url}`;
  return "";
}
function normalizeCandidate(raw) {
  if (!raw || typeof raw !== "object") return null;
  const roots = flattenRoots(raw);
  const title = pickRoots(roots, [
    "songname",
    "songName",
    "SongName",
    "filename",
    "Filename",
    "FileName",
    "audio_name",
    "audioName",
    "AudioName",
    "name",
    "Name",
    "title",
    "Title",
    "song_name"
  ]);
  if (!title) return null;
  let artist = pickRoots(roots, [
    "singername",
    "singerName",
    "SingerName",
    "singer",
    "Singer",
    "author_name",
    "authorName",
    "AuthorName",
    "artist",
    "Artist",
    "author"
  ]);
  if (!artist) {
    for (const root of roots) {
      const list = root.singerinfo ?? root.authors ?? root.singers ?? root.Singers ?? root.artists;
      if (Array.isArray(list) && list.length) {
        const names = list.map((item) => {
          if (typeof item === "string") return item;
          if (!isPlainObject(item)) return "";
          const base = isPlainObject(item.base) ? item.base : item;
          return cleanText(base.name ?? base.singername ?? base.author_name ?? base.AuthorName ?? base.singer);
        }).filter(Boolean);
        if (names.length) {
          artist = names.join(" / ");
          break;
        }
      }
    }
  }
  const album = pickRoots(roots, ["album_name", "albumName", "AlbumName", "albumname", "album", "Album"]);
  const cover = pickRoots(roots, [
    "coverUrl",
    "CoverUrl",
    "album_sizable_cover",
    "AlbumSizableCover",
    "sizable_cover",
    "union_cover",
    "cover",
    "Cover",
    "imgurl",
    "img",
    "Img",
    "Image",
    "pic",
    "Pic",
    "image",
    "AlbumImage"
  ]);
  const durationRaw = numberRoots(roots, [
    "duration",
    "Duration",
    "timelength",
    "time_length",
    "TimeLength",
    "duration_128",
    "duration_320",
    "duration_flac"
  ]);
  const duration2 = durationRaw > 1e4 ? Math.round(durationRaw / 1e3) : Math.round(durationRaw);
  return {
    title,
    artist,
    album,
    cover,
    coverUrl: normalizeCoverUrl(cover),
    hash: hashOf(roots),
    mixSongId: pickRoots(roots, [
      "mixsongid",
      "mixSongId",
      "MixSongId",
      "MixSongID",
      "album_audio_id",
      "albumAudioId",
      "AlbumAudioId",
      "AlbumAudioID",
      "audio_id",
      "audioId",
      "AudioId"
    ]),
    audioId: pickRoots(roots, ["audio_id", "audioId", "AudioId", "Audioid"]),
    songId: pickRoots(roots, ["songid", "songId", "SongID", "song_id"]),
    // 宿主归一化口径：album_audio_id 缺失时退回 mixsongid（不是 Audioid —— 那是 fileId）
    albumAudioId: pickRoots(roots, [
      "album_audio_id",
      "albumAudioId",
      "AlbumAudioId",
      "AlbumAudioID",
      "mixsongid",
      "mixSongId",
      "MixSongId",
      "MixSongID"
    ]),
    albumId: pickRoots(roots, ["album_id", "albumId", "AlbumId", "AlbumID", "albumid"]),
    duration: duration2
  };
}
function normalizeTitle(value) {
  return String(value || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").toLowerCase().replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]|【[^】]*】/g, "").replace(/\s*[-–—]\s*(live|remix|伴奏|纯音乐|现场|版).*$/i, "").replace(/[\s\-_—–·.,，。!！?？'"“”‘’:：;；/\\]+/g, "").trim();
}
function artistTokens(value) {
  return String(value || "").toLowerCase().split(/[\/&、,，;；+x×]|\s+feat\.?\s+|\s+ft\.?\s+/i).map((s) => s.replace(/[\s\-_—–·.]+/g, "")).filter(Boolean);
}
function artistMatch(local, candidate) {
  const a = artistTokens(local);
  const b = artistTokens(candidate);
  if (!a.length || !b.length) return 0;
  for (const x of a) {
    for (const y of b) {
      if (x === y) return 1;
      if (x.length >= 2 && y.length >= 2 && (x.includes(y) || y.includes(x))) return 0.8;
    }
  }
  return 0;
}
function scoreCandidate(track, candidate) {
  const localTitle = normalizeTitle(track.title || track.name);
  const candTitle = normalizeTitle(candidate.title);
  if (!localTitle || !candTitle) return 0;
  let score = 0;
  if (localTitle === candTitle) score += 60;
  else if (localTitle.length >= 2 && candTitle.length >= 2 && (localTitle.includes(candTitle) || candTitle.includes(localTitle))) {
    score += 35;
  } else {
    return 0;
  }
  const localArtist = track.artist || "";
  const candArtist = candidate.artist || "";
  if (localArtist && candArtist) {
    const hit = artistMatch(localArtist, candArtist);
    if (hit >= 1) score += 30;
    else if (hit >= 0.8) score += 20;
    else score -= 15;
  }
  const d1 = Number(track.duration || 0);
  const d2 = Number(candidate.duration || 0);
  if (d1 > 0 && d2 > 0) {
    const diff = Math.abs(d1 - d2);
    if (diff <= 3) score += 15;
    else if (diff <= 8) score += 8;
    else if (diff >= 25) score -= 10;
  }
  return score;
}
function pickBestCandidate(track, candidates) {
  let best = null;
  let bestScore = 0;
  for (const candidate of candidates || []) {
    const score = scoreCandidate(track, candidate);
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  if (!best || bestScore < 35) return null;
  return { candidate: best, score: bestScore };
}
function withTimeout(promise, ms, label) {
  if (!ms || ms <= 0) return promise;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const error = new Error(`${label || "操作"}超时`);
      error.code = "TIMEOUT";
      reject(error);
    }, ms);
    Promise.resolve(promise).then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}
function requireSearch(ctx) {
  const api = ctx?.kugou?.search?.search;
  if (typeof api !== "function") {
    const error = new Error("在线匹配不可用：请确认已登录 EchoMusic（插件需要 kugouApi 能力）");
    error.code = "NO_KUGOU";
    throw error;
  }
  return api;
}
async function searchSongs(ctx, keyword, limit = 12) {
  const api = requireSearch(ctx);
  const raw = await api(String(keyword || "").trim(), "song", 1, Math.max(1, Math.min(30, limit)));
  return extractSearchItems(raw).map(normalizeCandidate).filter(Boolean);
}
var HASH_RE = /^[0-9a-f]{16,64}$/i;
async function fetchKugouLyric(ctx, match) {
  const music = ctx?.kugou?.music;
  if (!music?.searchLyric || !music?.getLyric || !match?.hash) return "";
  const requests = [];
  const withAll = { hash: match.hash };
  if (match.duration) withAll.duration = match.duration;
  if (match.albumAudioId) withAll.albumAudioId = match.albumAudioId;
  requests.push(withAll);
  if (match.albumAudioId) requests.push({ hash: match.hash, ...match.duration ? { duration: match.duration } : {} });
  if (match.duration) requests.push({ hash: match.hash });
  const expectedMs = Number(match.duration || 0) * 1e3;
  const pickCandidate = (candidates) => {
    let best = null;
    let bestScore = -Infinity;
    for (const cand of candidates || []) {
      if (!cand?.id || !cand?.accesskey) continue;
      let score = Number(cand.score || 0) / 10;
      const dur = Number(cand.duration || 0);
      if (expectedMs > 0 && dur > 0) {
        const diff = Math.abs(dur - expectedMs);
        if (diff <= 3e3) score += 50;
        else if (diff <= 1e4) score += 20;
        else if (diff > 25e3) score -= 60;
        else score -= 10;
      }
      const candSong = normalizeTitle(cand.song || cand.songname || cand.song_name || "");
      if (candSong) {
        if (normalizeTitle(match.title) === candSong) score += 30;
        else score -= 20;
      }
      const candSinger = String(cand.singer || cand.singername || cand.singerName || "");
      if (candSinger && match.artist) {
        if (artistMatch(match.artist, candSinger) > 0) score += 20;
        else score -= 20;
      }
      if (score > bestScore) {
        bestScore = score;
        best = cand;
      }
    }
    return best && bestScore > -20 ? best : null;
  };
  for (const params of requests) {
    try {
      const search = await music.searchLyric(params);
      const candidates = search?.candidates || search?.data?.candidates || [];
      const chosen = pickCandidate(candidates);
      if (!chosen) continue;
      const detail = await music.getLyric(String(chosen.id), String(chosen.accesskey));
      const content = detail?.decodeContent || detail?.content || detail?.data?.decodeContent || detail?.data?.content || "";
      if (typeof content === "string" && content.trim()) return content.trim();
    } catch {
    }
  }
  return "";
}
async function matchOnline(ctx, track, { withLyric = true, timeoutMs = 0, limit = 12 } = {}) {
  const title = pickString(track?.title, track?.name);
  if (!title) return null;
  const artist = pickString(track?.artist);
  const queries = [];
  if (artist) {
    const primary = artistTokens(artist)[0] || artist;
    queries.push(`${title} ${primary}`);
  }
  queries.push(title);
  let matched = null;
  let usedQuery = "";
  for (const query of [...new Set(queries)]) {
    const candidates = await withTimeout(searchSongs(ctx, query, limit), timeoutMs, "在线匹配");
    const hit = pickBestCandidate(track, candidates);
    if (hit) {
      matched = hit;
      usedQuery = query;
      break;
    }
  }
  if (!matched) return null;
  const candidate = matched.candidate;
  const result = {
    source: "kugou",
    matchedAt: Date.now(),
    score: matched.score,
    query: usedQuery,
    kugouId: pickString(candidate.mixSongId, candidate.hash),
    hash: candidate.hash || "",
    mixSongId: candidate.mixSongId || "",
    albumAudioId: candidate.albumAudioId || "",
    albumId: candidate.albumId || "",
    title: candidate.title || title,
    artist: candidate.artist || artist,
    album: candidate.album || track?.album || "",
    duration: candidate.duration || Math.round(Number(track?.duration || 0)),
    cover: candidate.cover || "",
    coverUrl: candidate.coverUrl || "",
    lyric: ""
  };
  if (withLyric) {
    let lyric = "";
    const originalHash = String(track?.hash || "").trim().toLowerCase();
    if (HASH_RE.test(originalHash) && originalHash !== result.hash) {
      lyric = await withTimeout(
        fetchKugouLyric(ctx, {
          ...result,
          hash: originalHash,
          albumAudioId: track?.albumAudioId || result.albumAudioId
        }),
        timeoutMs,
        "歌词获取"
      );
    }
    if (!lyric) lyric = await withTimeout(fetchKugouLyric(ctx, result), timeoutMs, "歌词获取");
    result.lyric = lyric;
  }
  return result;
}
function isMatchFresh(match, maxAgeMs = 30 * 24 * 3600 * 1e3) {
  if (!match || typeof match !== "object") return false;
  const at = Number(match.matchedAt || 0);
  return at > 0 && Date.now() - at < maxAgeMs;
}

// src/exporter.js
function triggerDownload(filename, href, revoke) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (revoke) setTimeout(() => URL.revokeObjectURL(href), 1e3);
}
function saveDataUrl(filename, dataUrl) {
  if (!dataUrl) throw new Error("没有可导出的图片");
  triggerDownload(filename, dataUrl, false);
}
function toCsv(header2, rows) {
  const esc = (v) => {
    const text = String(v ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [header2.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\r\n");
}
function saveCsv(filename, header2, rows) {
  const blob = new Blob([`\uFEFF${toCsv(header2, rows)}`], { type: "text/csv;charset=utf-8" });
  triggerDownload(filename, URL.createObjectURL(blob), true);
}
function safeName(text, fallback = "export") {
  const base = String(text || "").replace(/[\\:*?"<>|]/g, "_").trim();
  return base || fallback;
}

// src/ui/runtime.js
var V = null;
var Fragment = null;
function setVue(vue) {
  V = vue;
  Fragment = vue.Fragment ?? "fragment";
}
function getVue() {
  if (!V) throw new Error("Vue 运行时尚未注入，插件初始化未完成");
  return V;
}
function h(...args) {
  if (!V) throw new Error("Vue 运行时尚未注入，插件初始化未完成");
  return V.h(...args);
}

// src/ui/InspectorPage.jsx
function createInspectorPage({ ui, actions }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const s = ui.inspector;
  return defineComponent({
    name: "EchoInspectorPage",
    setup() {
      const toggle = (file) => {
        const i = s.selected.findIndex((x) => x.path === file.path);
        if (i >= 0) s.selected.splice(i, 1);
        else s.selected.push(file);
      };
      const isSelected = (file) => s.selected.some((x) => x.path === file.path);
      return () => {
        const files = s.files || [];
        const count = s.selected.length;
        return h("div", { class: "eai-page" }, [
          h("header", { class: "eai-head" }, [
            h("div", {}, [
              h("h2", {}, "音质核验"),
              h(
                "p",
                { class: "eai-sub" },
                s.directory?.displayPath ? `目录：${s.directory.displayPath}${files.length ? ` · ${files.length} 个音频文件` : ""}` : "选择一个音乐目录，勾选文件后核验或对比"
              )
            ]),
            h("div", { class: "eai-head-ops" }, [
              h("button", { class: "eai-btn", disabled: s.busy, onClick: () => actions.pickFolderLegacy() }, "选择文件夹"),
              files.length ? h("button", { class: "eai-btn ghost", disabled: s.busy, onClick: () => actions.refreshFiles() }, "刷新") : null
            ])
          ]),
          s.error ? h("div", { class: "eai-dialog-note" }, s.error) : null,
          h("div", { class: "eai-cards" }, [
            h("div", { class: "eai-card" }, [
              h("span", { class: "eai-card-label" }, "可选文件"),
              h("strong", { class: "eai-card-value" }, String(files.length)),
              h("span", { class: "eai-card-hint" }, s.truncated ? "已达上限，仅显示前若干" : "当前目录")
            ]),
            h("div", { class: "eai-card" }, [
              h("span", { class: "eai-card-label" }, "已选择"),
              h("strong", { class: "eai-card-value" }, String(count)),
              h("span", { class: "eai-card-hint" }, count >= 2 ? "可对比" : "对比需 ≥2")
            ])
          ]),
          h("div", { class: "eai-toolbar" }, [
            h(
              "button",
              {
                class: "eai-btn primary",
                disabled: s.busy || count < 1,
                onClick: () => actions.analyzeSelected()
              },
              count > 1 ? `核验首个（已选 ${count}）` : "核验选中"
            ),
            h(
              "button",
              {
                class: "eai-btn",
                disabled: s.busy || count < 2,
                onClick: () => actions.compareSelected()
              },
              "对比选中（≥2）"
            ),
            count ? h("button", { class: "eai-btn ghost", onClick: () => actions.clearSelection() }, "清空选择") : null,
            s.busy ? h("span", { class: "eai-dialog-tip" }, s.progress || "处理中…") : null
          ]),
          files.length ? h(
            "div",
            { class: "eai-list" },
            files.map(
              (f) => h(
                "div",
                {
                  class: ["eai-row", isSelected(f) ? "is-on" : ""],
                  key: f.path,
                  onClick: () => toggle(f),
                  title: f.path
                },
                [
                  h("span", { class: "eai-check" }, isSelected(f) ? "✓" : ""),
                  h("span", { class: "eai-row-name" }, f.name),
                  h("span", { class: "eai-row-meta" }, formatBytes(f.size))
                ]
              )
            )
          ) : h("div", { class: "eai-empty" }, [
            h("p", {}, s.directory ? "这个目录下没有找到音频文件" : "还没有选择目录"),
            !s.directory ? h("button", { class: "eai-btn", onClick: () => actions.pickFolderLegacy() }, "选择文件夹") : null
          ])
        ]);
      };
    }
  });
}

// src/ui/LibraryPage.jsx
function createLibraryPage({ ctx, ui, actions }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const s = ui.library;
  const Inspector = createInspectorPage({ ui, actions });
  return defineComponent({
    name: "EchoLibraryPage",
    setup() {
      const rowPlay = (index) => actions.playAt(index);
      return () => {
        const tracks = s.view || [];
        const playingKey = s.playingKey;
        const tab = (id, label) => h(
          "button",
          { class: ["eai-tab", s.tab === id ? "is-on" : ""], onClick: () => s.tab = id },
          label
        );
        return h("div", { class: "eai-page" }, [
          h("header", { class: "eai-head" }, [
            h("div", {}, [
              h("h2", {}, "本地音乐"),
              h(
                "p",
                { class: "eai-sub" },
                s.folder ? `${s.folder} · ${s.tracks.length} 首` : "选择一个音乐文件夹，扫描后即可播放与核验"
              )
            ]),
            h("div", { class: "eai-head-ops" }, [
              h("button", { class: "eai-btn", disabled: s.busy, onClick: () => actions.pickFolder() }, "选择文件夹"),
              s.tracks.length ? h("button", { class: "eai-btn ghost", disabled: s.busy, onClick: () => actions.rescan() }, "重新扫描") : null
            ])
          ]),
          h("div", { class: "eai-tabs" }, [tab("library", "曲库"), tab("inspect", "核验")]),
          s.error ? h("div", { class: "eai-dialog-note" }, s.error) : null,
          s.tab === "inspect" ? h(Inspector) : h("div", {}, [
            h("div", { class: "eai-toolbar" }, [
              h("input", {
                class: "eai-search",
                placeholder: "搜索标题 / 歌手 / 专辑",
                value: s.keyword,
                onInput: (e2) => actions.setKeyword(e2.target.value)
              }),
              h(
                "select",
                {
                  class: "eai-select",
                  value: s.sort,
                  onChange: (e2) => actions.setSort(e2.target.value)
                },
                [
                  h("option", { value: "default" }, "专辑 / 曲序"),
                  h("option", { value: "title" }, "标题"),
                  h("option", { value: "artist" }, "歌手"),
                  h("option", { value: "duration" }, "时长"),
                  h("option", { value: "size" }, "体积")
                ]
              ),
              tracks.length ? h("button", { class: "eai-btn primary", onClick: () => actions.playAt(0) }, "播放全部") : null,
              h("span", { class: "eai-dialog-tip" }, `${tracks.length} 首`)
            ]),
            tracks.length ? h(
              "div",
              { class: "eai-list" },
              tracks.map(
                (t2, i) => h(
                  "div",
                  {
                    class: ["eai-row", t2.key === playingKey ? "is-playing" : ""],
                    key: t2.key,
                    title: t2.path
                  },
                  [
                    h("span", { class: "eai-row-idx" }, t2.key === playingKey ? "▶" : String(i + 1)),
                    t2.matched?.coverUrl ? h("span", { class: "eai-row-cover" }, [
                      h("img", {
                        class: "eai-cover",
                        src: t2.matched.coverUrl,
                        alt: "",
                        loading: "lazy",
                        onError: (e2) => {
                          e2.target.style.visibility = "hidden";
                        }
                      })
                    ]) : null,
                    h("span", { class: "eai-row-main" }, [
                      h("strong", {}, t2.matched?.title || t2.title || t2.name),
                      h(
                        "em",
                        {},
                        [
                          t2.matched?.artist || t2.artist || "未知歌手",
                          t2.matched?.album || t2.album ? ` · ${t2.matched?.album || t2.album}` : ""
                        ].join("")
                      )
                    ]),
                    t2.matched ? h("span", { class: "eai-row-tag is-match", title: "已在线匹配歌手 / 专辑 / 封面 / 歌词" }, t2.matched.lyric ? "已匹配·歌词" : "已匹配") : null,
                    h("span", { class: "eai-row-meta" }, formatDuration(t2.duration)),
                    h("span", { class: "eai-row-meta" }, formatBytes(t2.size)),
                    h("span", { class: "eai-row-tag" }, (t2.ext || "").replace(".", "").toUpperCase()),
                    h("span", { class: "eai-row-ops" }, [
                      h(
                        "button",
                        {
                          class: "eai-btn tiny",
                          onClick: (e2) => {
                            e2.stopPropagation();
                            rowPlay(i);
                          }
                        },
                        "播放"
                      ),
                      h(
                        "button",
                        {
                          class: "eai-btn tiny ghost",
                          disabled: Boolean(s.matching?.[t2.key]),
                          onClick: (e2) => {
                            e2.stopPropagation();
                            actions.matchTrack(t2);
                          }
                        },
                        s.matching?.[t2.key] ? "匹配中…" : "匹配"
                      ),
                      h(
                        "button",
                        {
                          class: "eai-btn tiny ghost",
                          onClick: (e2) => {
                            e2.stopPropagation();
                            actions.inspectTrack(t2);
                          }
                        },
                        "核验"
                      )
                    ])
                  ]
                )
              )
            ) : h("div", { class: "eai-empty" }, [
              h("p", {}, s.folder ? "没有找到音频文件" : "还没有扫描过目录"),
              !s.folder ? h("button", { class: "eai-btn", onClick: () => actions.pickFolder() }, "选择文件夹") : null
            ])
          ])
        ]);
      };
    }
  });
}

// src/ui/FfmpegDialog.jsx
var FFMPEG_DOWNLOAD_URL = "https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases";
var FFMPEG_OFFICIAL_URL = "https://ffmpeg.org/download.html";
function createFfmpegDialog({ ctx, ui, actions }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const p = ui.ffmpegPrompt;
  const close = () => {
    p.open = false;
  };
  return defineComponent({
    name: "EchoFfmpegDialog",
    setup() {
      return () => {
        if (!p.open) return null;
        const ext = String(p.ext || "").replace(".", "").toUpperCase();
        return h("div", { class: "eai-overlay", onClick: (e2) => e2.target === e2.currentTarget && close() }, [
          h("div", { class: "eai-dialog" }, [
            h("div", { class: "eai-dialog-head" }, [
              h("div", {}, [
                h("div", { class: "eai-dialog-title" }, ext ? `${ext} 需要 ffmpeg 解码` : "需要 ffmpeg 解码"),
                h("div", { class: "eai-dialog-sub" }, "FLAC / WAV / MP3 已内置解码，只有其它格式才需要它")
              ]),
              h("button", { class: "eai-btn ghost tiny", onClick: close }, "✕")
            ]),
            h("div", { class: "eai-dialog-body" }, [
              h("div", { class: "eai-field-label" }, "下载地址（点一下复制）"),
              h(
                "div",
                {
                  class: "eai-url",
                  title: "点击复制",
                  onClick: () => actions.copyFfmpegUrl()
                },
                FFMPEG_DOWNLOAD_URL
              ),
              h(
                "div",
                { class: "eai-dialog-tip" },
                "这是 FFmpeg 官方 download 页列出的 Windows 构建之一，在 GitHub 上可直接查看发布记录；下载 ffmpeg-master-latest-win64-lgpl.zip 即可。"
              ),
              h(
                "div",
                { class: "eai-dialog-tip" },
                "官方下载页：",
                h("span", { class: "eai-url-inline" }, FFMPEG_OFFICIAL_URL)
              ),
              h(
                "div",
                { class: "eai-dialog-tip" },
                "解压后把里面的 ffmpeg.exe 放进插件目录的 bin 子目录，再点「重新检测」。"
              ),
              h("div", { class: "eai-dialog-tip" }, "或者直接用 -full 安装包，里面已经带好了。")
            ]),
            h("div", { class: "eai-dialog-foot" }, [
              h("div", { class: "eai-dialog-actions" }, [
                h("button", { class: "eai-btn tiny", onClick: () => actions.copyFfmpegUrl() }, "复制链接"),
                h("button", { class: "eai-btn tiny ghost", onClick: () => actions.openPluginDir() }, "打开插件目录"),
                h("button", { class: "eai-btn tiny ghost", onClick: () => actions.redetectFfmpeg() }, "重新检测"),
                h("button", { class: "eai-btn tiny ghost", onClick: close }, "关闭")
              ])
            ])
          ])
        ]);
      };
    }
  });
}

// src/ui/SpectrumDialog.jsx
function createSpectrumDialog({ ui, actions, onExportImage, onExportCompare }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const d = ui.spectrum;
  const exportImage = (result) => (onExportImage || actions?.exportImage)?.(result);
  const exportCompare = (compare) => (onExportCompare || actions?.exportCompare)?.(compare);
  const close = () => {
    if (actions?.closeSpectrum) {
      actions.closeSpectrum();
      return;
    }
    if (d.loading) {
      d.loading = false;
      d.progress = "";
      d.result = null;
      d.minimized = false;
    }
    d.open = false;
  };
  const minimize = () => (actions?.minimizeSpectrum ? actions.minimizeSpectrum() : d.minimized = true, d.open = false);
  const expand = () => (actions?.expandSpectrum ? actions.expandSpectrum() : d.minimized = false, d.open = true);
  const reanalyze = () => actions?.reanalyzeSpectrum?.();
  const bar = (band) => {
    const db = Number.isFinite(band.db) ? band.db : -110;
    const pct = Math.max(2, Math.min(100, (db + 110) / 110 * 100));
    return h("div", { class: "eai-band-row", key: band.label }, [
      h("span", { class: "eai-band-label" }, band.label),
      h("span", { class: "eai-band-track" }, [h("i", { style: `width:${pct}%` })]),
      h("span", { class: "eai-band-db" }, Number.isFinite(band.db) ? `${band.db.toFixed(1)} dB` : "—")
    ]);
  };
  const screenRow = (result) => {
    if (!result?.screening) return null;
    const tone = VERDICT_TONE[result.screening.verdict] || "mute";
    return h("div", { class: ["eai-screen", `is-${tone}`] }, [
      h("span", { class: "eai-screen-badge" }, VERDICT_LABEL[result.screening.verdict] || result.screening.verdict),
      h("span", { class: "eai-screen-text" }, result.screening.note),
      result.declaredText ? h("span", { class: "eai-screen-decl" }, `声明 ${result.declaredText}`) : null
    ]);
  };
  const compareView = (c) => h("div", { class: "eai-compare-view" }, [
    h("img", { class: "eai-compare-line", src: c.imageUrl, alt: "多文件对比频谱" }),
    h("div", { class: "eai-compare-table" }, [
      h("div", { class: "eai-compare-tr head" }, [
        h("span", {}, "文件 / 结论"),
        h("span", {}, "声明"),
        h("span", {}, "体积"),
        h("span", {}, "带宽"),
        h("span", {}, "落差")
      ]),
      ...c.versions.map(
        (v) => h("div", { class: "eai-compare-tr", key: v.path || v.label }, [
          h("span", { class: "eai-compare-quality" }, [
            v.label,
            v.screening ? h(
              "em",
              { class: `eai-chip tone-${VERDICT_TONE[v.screening.verdict] || "mute"}`, title: v.screening.note },
              VERDICT_LABEL[v.screening.verdict] || v.screening.verdict
            ) : null
          ]),
          h("span", { class: "eai-scan-mono" }, v.declaredText || "—"),
          h("span", {}, formatBytes(v.bytes)),
          h("span", {}, v.bandwidth ? `${(v.bandwidth / 1e3).toFixed(1)}k` : "—"),
          h("span", {}, v.tilt === null || v.tilt === void 0 ? "—" : v.tilt.toFixed(1))
        ])
      )
    ]),
    h(
      "div",
      { class: "eai-dialog-tip" },
      c.alignLoudness === false ? "未做响度对齐。" : "已按整段 RMS 对齐响度，避免把「更响」误读成「更好」；有效带宽按 -50 dB 口径。"
    )
  ]);
  return defineComponent({
    name: "EchoInspectorDialog",
    setup() {
      return () => {
        const isCompare = d.mode === "compare";
        const result = d.result;
        const hasCompare = isCompare && d.compare?.ready;
        if (!d.open) {
          if (!d.minimized) return null;
          const label = d.targetLabel || "本地文件";
          const status = d.loading ? d.progress || "分析中…" : hasCompare ? "对比完成" : "核验完成";
          return h("div", { class: "eai-mini-pill" }, [
            h("span", { class: "eai-mini-dot" + (d.loading ? " busy" : "") }),
            h("span", { class: "eai-mini-text", title: label }, `${status} · ${label}`),
            h("button", { class: "eai-btn tiny ghost", onClick: expand }, "展开"),
            d.loading ? h("button", { class: "eai-btn tiny ghost", onClick: () => actions?.cancelSpectrum?.() }, "取消") : !isCompare ? h("button", { class: "eai-btn tiny ghost", onClick: reanalyze }, "重新分析") : null,
            h("button", { class: "eai-btn tiny ghost", title: "关闭", onClick: close }, "✕")
          ]);
        }
        return h("div", { class: "eai-overlay", onClick: (e2) => e2.target === e2.currentTarget && close() }, [
          h("div", { class: "eai-dialog eai-spectrum" }, [
            h("div", { class: "eai-dialog-head" }, [
              h("div", {}, [
                h("div", { class: "eai-dialog-title" }, isCompare ? "多文件对比" : "音质核验"),
                h(
                  "div",
                  { class: "eai-dialog-sub" },
                  isCompare ? `${d.compare?.versions?.length || 0} 个文件` : result?.file?.label || result?.file?.path || "本地文件"
                )
              ]),
              h("div", { class: "eai-dialog-head-ops" }, [
                d.loading || result || hasCompare ? h("button", { class: "eai-btn ghost tiny", title: "最小化（分析继续，结束后自动弹出）", onClick: minimize }, "最小化") : null,
                h("button", { class: "eai-btn ghost tiny", title: "关闭", onClick: close }, "✕")
              ])
            ]),
            h("div", { class: "eai-dialog-body" }, [
              d.loading ? h("div", { class: "eai-dialog-loading" }, [
                h("div", { class: "eai-bar indeterminate" }),
                h("span", {}, d.progress || "分析中…")
              ]) : null,
              d.error ? h("div", { class: "eai-dialog-note" }, d.error) : null,
              !d.loading && !isCompare && result ? h("div", {}, [
                h("img", { class: "eai-compare-line", src: result.imageUrl, alt: "频谱图" }),
                h("div", { class: "eai-bands" }, result.bands.map(bar)),
                screenRow(result)
              ]) : null,
              !d.loading && hasCompare ? compareView(d.compare) : null
            ]),
            h("div", { class: "eai-dialog-foot" }, [
              h(
                "span",
                { class: "eai-dialog-tip" },
                "结论基于频谱断崖与声明规格，「疑似」不等于证据，需结合来源判断。"
              ),
              h("div", { class: "eai-dialog-actions" }, [
                !d.loading ? h("button", { class: "eai-btn ghost", title: "对当前播放的曲目重新分析", onClick: reanalyze }, "重新分析") : null,
                hasCompare ? h("button", { class: "eai-btn ghost", onClick: () => exportCompare(d.compare) }, "导出 CSV") : result?.imageUrl ? h("button", { class: "eai-btn ghost", onClick: () => exportImage(result) }, "导出图片") : null,
                d.loading ? h("button", { class: "eai-btn ghost", onClick: close }, "取消") : h("button", { class: "eai-btn ghost", onClick: close }, "关闭")
              ])
            ])
          ])
        ]);
      };
    }
  });
}

// src/index.js
var runtime = null;
function withErrorBoundary(component, name) {
  const vue = getVue();
  return vue.defineComponent({
    name: `Guarded${name}`,
    setup() {
      return () => vue.h(component, {
        onErrorCaptured: (error) => {
          console.warn(`[echo-inspector] ${name} 渲染失败`, error?.message || error);
          return false;
        }
      });
    }
  });
}
function progressTo(state) {
  return (message) => {
    if (typeof message === "string") state.progress = message;
  };
}
async function activate(ctx) {
  setVue(ctx.vue);
  const vue = getVue();
  const ui = vue.reactive({
    library: {
      tab: "library",
      folder: "",
      tracks: [],
      view: [],
      keyword: "",
      sort: "default",
      playingKey: "",
      busy: false,
      progress: "",
      error: "",
      /** 正在匹配在线信息的曲目 key → true */
      matching: {}
    },
    inspector: {
      directory: null,
      files: [],
      truncated: false,
      selected: [],
      busy: false,
      progress: "",
      error: ""
    },
    ffmpegPrompt: {
      open: false,
      ext: ""
    },
    spectrum: {
      open: false,
      // 最小化：窗口藏起来，分析继续；分析结束自动重新弹出；已完成时最小化则保留结果
      minimized: false,
      // 正在/最近分析的对象名（最小化条上显示）
      targetLabel: "",
      // 上次分析的本地对象：没有播放曲目时「重新分析」沿用它
      lastTarget: null,
      mode: "single",
      loading: false,
      progress: "",
      error: "",
      result: null,
      compare: { ready: false, imageUrl: "", versions: [], alignLoudness: true }
    }
  });
  const ffmpeg = new FfmpegLocator(ctx);
  const canvasFactory = (w, h2) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h2;
    return canvas;
  };
  const analyzer = new Analyzer({ ctx, ffmpeg, canvasFactory });
  const library = new Library(ctx);
  const player = new LocalPlayer(ctx, library);
  const sourceRegistered = player.registerSource();
  const matchInFlight = /* @__PURE__ */ new Map();
  const matchTrackOnline = async (track, { manual = false, force = false, timeoutMs = 0 } = {}) => {
    const item = track?.key && library.get(track.key) || track;
    if (!item?.key) return null;
    const cached = item.matched;
    if (!force && isMatchFresh(cached) && cached.lyric) return cached;
    if (matchInFlight.has(item.key)) {
      try {
        return await matchInFlight.get(item.key);
      } catch (error) {
        if (manual) throw error;
        return null;
      }
    }
    const task = (async () => {
      const match = await matchOnline(
        ctx,
        { title: item.title, artist: item.artist, album: item.album, duration: item.duration },
        { withLyric: true, timeoutMs: manual ? timeoutMs : timeoutMs || 3e3 }
      );
      if (!match) return null;
      const saved = { ...match, matchedAt: Date.now() };
      library.setMatched(item.key, saved);
      if (track && typeof track === "object" && track !== item) track.matched = saved;
      await library.save();
      return saved;
    })();
    matchInFlight.set(item.key, task);
    try {
      return await task;
    } catch (error) {
      if (manual) throw error;
      console.warn("[echo-inspector] 在线匹配失败", error?.message || error);
      return null;
    } finally {
      matchInFlight.delete(item.key);
    }
  };
  const registerLyricResolver = () => {
    if (typeof ctx.lyrics?.registerResolver !== "function") return;
    try {
      ctx.lyrics.registerResolver({
        id: "echo-inspector-local-match",
        order: 60,
        match({ track }) {
          const key = String(track?.hash || track?.id || "");
          if (!key) return false;
          return Boolean(library.get(key) || track?.localTrack || track?.source === "local-media");
        },
        async resolve({ track }) {
          const key = String(track?.hash || track?.id || "");
          let item = key ? library.get(key) : null;
          if (!item && track?.filePath) item = library.tracks.find((t2) => t2.path === track.filePath) || null;
          if (!item) return null;
          let m = item.matched;
          if (!m?.lyric) {
            try {
              m = await matchTrackOnline(item, { timeoutMs: 4e3 });
            } catch {
              m = null;
            }
          }
          return m?.lyric ? { source: "酷狗", lyric: m.lyric } : null;
        }
      });
    } catch (error) {
      console.warn("[echo-inspector] 注册歌词解析器失败", error?.message || error);
    }
  };
  registerLyricResolver();
  let runSeq = 0;
  let activeRun = null;
  const abortError2 = () => {
    const error = new Error("分析已取消");
    error.code = "ABORTED";
    return error;
  };
  const isCurrentRun = (run) => Boolean(run) && run.id === runSeq && !run.ctrl.signal.aborted;
  const launchSpectrum = async ({ mode: mode2, label, task, apply, extFallback = "" }) => {
    const previous = activeRun;
    activeRun = null;
    try {
      previous?.ctrl?.abort();
    } catch {
    }
    const ctrl = new AbortController();
    const run = { id: ++runSeq, ctrl };
    activeRun = run;
    ui.spectrum.open = true;
    ui.spectrum.minimized = false;
    ui.spectrum.mode = mode2;
    ui.spectrum.loading = true;
    ui.spectrum.error = "";
    ui.spectrum.progress = "准备中…";
    ui.spectrum.targetLabel = label || "";
    if (mode2 === "compare") {
      ui.spectrum.compare = { ready: false, imageUrl: "", versions: [], alignLoudness: true };
    } else {
      ui.spectrum.result = null;
    }
    try {
      await ffmpeg.detect();
      if (ctrl.signal.aborted) throw abortError2();
      const value = await task(ctrl.signal);
      if (!isCurrentRun(run)) return;
      apply(value);
    } catch (error) {
      if (!isCurrentRun(run) || error?.code === "ABORTED") return;
      if (error?.code === "FFMPEG_MISSING") {
        ui.ffmpegPrompt.ext = error.ext || extFallback || "";
        ui.ffmpegPrompt.open = true;
        ui.spectrum.open = false;
      } else {
        ui.spectrum.error = error?.message || String(error);
      }
    } finally {
      if (activeRun === run) activeRun = null;
      if (isCurrentRun(run)) {
        ui.spectrum.loading = false;
        ui.spectrum.progress = "";
        if (ui.spectrum.minimized) {
          ui.spectrum.minimized = false;
          ui.spectrum.open = true;
        }
      }
    }
  };
  const absoluteOf = (dir, rel) => {
    const base = String(dir?.displayPath || "").replace(/[\\/]+$/, "");
    if (!base) return "";
    return rel ? `${base}\\${String(rel).replace(/\//g, "\\")}` : base;
  };
  const listAudio = async (dir) => {
    const res = await ctx.fs.listFiles({
      directory: dir,
      options: { recursive: true, maxDepth: 3, limit: 2e3, kinds: ["audio"] }
    });
    const entries = res?.files ?? res?.entries ?? [];
    return {
      truncated: Boolean(res?.limitReached),
      files: entries.map((e2) => ({
        name: e2.name,
        relPath: e2.relativePath,
        path: absoluteOf(dir, e2.relativePath),
        size: Number(e2.size || 0)
      }))
    };
  };
  const refreshView = () => {
    ui.library.view = library.query({ keyword: ui.library.keyword, sort: ui.library.sort });
  };
  const actions = {
    // ---------- 曲库 ----------
    async pickFolder() {
      try {
        const res = await ctx.dialog.selectDirectory({ purpose: "选择本地音乐目录" });
        if (!res || res.canceled) return;
        const folder = res.paths && res.paths[0] || res.path || "";
        if (!folder) return;
        await actions.scanFolder(folder);
      } catch (error) {
        ui.library.error = error?.message || String(error);
      }
    },
    async scanFolder(folder) {
      ui.library.busy = true;
      ui.library.error = "";
      ui.library.progress = "扫描中…";
      try {
        const result = await library.scanFolder(folder, (msg) => {
          ui.library.progress = msg;
        });
        ui.library.folder = folder;
        ui.library.tracks = library.tracks;
        refreshView();
        ctx.toast?.success?.(`扫描完成：${result.total} 首`);
      } catch (error) {
        ui.library.error = error?.message || String(error);
      } finally {
        ui.library.busy = false;
        ui.library.progress = "";
      }
    },
    rescan() {
      if (ui.library.folder) return actions.scanFolder(ui.library.folder);
      return actions.pickFolder();
    },
    setKeyword(value) {
      ui.library.keyword = String(value || "");
      refreshView();
    },
    setSort(value) {
      ui.library.sort = String(value || "default");
      refreshView();
    },
    async redetectFfmpeg() {
      const path = await ffmpeg.detect(true);
      if (path) {
        ui.ffmpegPrompt.open = false;
        ctx.toast?.success?.("已找到 ffmpeg");
      } else {
        ctx.toast?.warning?.(ffmpeg.detectReason || "仍未找到 ffmpeg.exe");
      }
    },
    async copyFfmpegUrl() {
      try {
        await navigator.clipboard.writeText(FFMPEG_DOWNLOAD_URL);
        ctx.toast?.success?.("下载地址已复制");
      } catch {
        ctx.toast?.warning?.(FFMPEG_DOWNLOAD_URL);
      }
    },
    openPluginDir() {
      const dir = String(ctx.descriptor?.directory || "");
      const shell = ctx.shell || ctx.electron?.shell;
      if (shell?.openPath && dir) {
        Promise.resolve(shell.openPath(dir)).catch(() => {
        });
        return;
      }
      actions.copyPluginDir();
      ctx.toast?.info?.("已复制插件目录路径，请手动粘贴到资源管理器");
    },
    async copyPluginDir() {
      const dir = String(ctx.descriptor?.directory || "");
      try {
        await navigator.clipboard.writeText(dir);
        ctx.toast?.success?.("插件目录路径已复制");
      } catch {
        ctx.toast?.warning?.(dir || "拿不到插件目录");
      }
    },
    async playAt(index) {
      const list = ui.library.view;
      if (!list.length) return;
      try {
        const start = Math.min(Math.max(0, index), list.length - 1);
        try {
          await matchTrackOnline(list[start], { timeoutMs: 3500 });
        } catch {
        }
        ui.library.tracks = library.tracks;
        refreshView();
        const song = await player.play(ui.library.view, start);
        ui.library.playingKey = song.id;
        const snap = player.snapshot();
        if (snap.state === "error") ctx.toast?.warning?.("宿主播放失败，请查看控制台日志");
        else ctx.toast?.info?.(`播放：${song.title}`);
      } catch (error) {
        ui.library.error = error?.message || String(error);
        ctx.toast?.warning?.(error?.message || "播放失败");
      }
    },
    /** 手动在线匹配一首：强制刷新歌手 / 专辑 / 封面 / 歌词并落盘到插件索引 */
    async matchTrack(track) {
      const item = track?.key ? library.get(track.key) : track;
      if (!item?.key) return null;
      const key = item.key;
      ui.library.matching = { ...ui.library.matching, [key]: true };
      try {
        const m = await matchTrackOnline(item, { manual: true, force: true });
        ui.library.tracks = library.tracks;
        refreshView();
        if (!m) {
          ctx.toast?.warning?.(`没有找到《${item.title || item.name || "这首歌"}》的在线匹配，已保留本地信息`);
          return null;
        }
        const extra = [m.artist, m.album].filter(Boolean).join(" · ");
        ctx.toast?.success?.(`已匹配：${m.title || item.title}${extra ? `（${extra}）` : ""}`);
        return m;
      } catch (error) {
        ctx.toast?.warning?.(`在线匹配失败：${error?.message || "未知原因"}`);
        return null;
      } finally {
        const next = { ...ui.library.matching };
        delete next[key];
        ui.library.matching = next;
      }
    },
    async inspectTrack(track) {
      if (!track?.path) return;
      const label = track.title || track.name || "本地文件";
      ui.spectrum.lastTarget = { path: track.path, label, ext: track.ext || "" };
      await launchSpectrum({
        mode: "single",
        label,
        extFallback: track.ext || "",
        task: (signal) => analyzer.analyze({ path: track.path, label }, progressTo(ui.spectrum), { signal }),
        apply: (result) => {
          ui.spectrum.result = result;
        }
      });
    },
    // ---------- 核验（独立目录） ----------
    async pickFolderLegacy() {
      ui.inspector.busy = true;
      ui.inspector.error = "";
      try {
        const res = await ctx.fs.requestDirectory({
          access: "read",
          purpose: "选择要核验的音乐目录",
          persist: true
        });
        if (!res?.ok) throw new Error(res?.error?.message || "打开目录选择器失败");
        if (res.canceled) return;
        const dir = res.directory;
        ui.inspector.directory = dir;
        ui.inspector.selected = [];
        await actions.refreshFiles();
      } catch (error) {
        ui.inspector.error = error?.message || String(error);
      } finally {
        ui.inspector.busy = false;
      }
    },
    async refreshFiles() {
      const dir = ui.inspector.directory;
      if (!dir) return;
      ui.inspector.busy = true;
      ui.inspector.error = "";
      try {
        const { files, truncated } = await listAudio(dir);
        ui.inspector.files = files;
        ui.inspector.truncated = truncated;
        ui.inspector.selected = ui.inspector.selected.filter((s) => files.some((f) => f.path === s.path));
      } catch (error) {
        ui.inspector.error = error?.message || String(error);
      } finally {
        ui.inspector.busy = false;
      }
    },
    clearSelection() {
      ui.inspector.selected = [];
    },
    /** 核验选中的第一个文件（多选时提示口径） */
    async analyzeSelected() {
      const files = ui.inspector.selected;
      if (!files.length) return;
      const target = files[0];
      const label = target.name || "本地文件";
      ui.spectrum.lastTarget = { path: target.path, label, ext: target.ext || "" };
      await launchSpectrum({
        mode: "single",
        label,
        extFallback: target.ext || "",
        task: (signal) => analyzer.analyze({ path: target.path, label }, progressTo(ui.spectrum), { signal }),
        apply: (result) => {
          ui.spectrum.result = result;
        }
      });
    },
    async compareSelected() {
      const files = ui.inspector.selected;
      if (files.length < 2) return;
      await launchSpectrum({
        mode: "compare",
        label: `${files.length} 个文件对比`,
        extFallback: files.find((f) => f.ext && ![".flac", ".wav", ".mp3"].includes(String(f.ext).toLowerCase()))?.ext || "",
        task: (signal) => analyzer.compare(
          files.map((f) => ({ path: f.path, label: f.name })),
          progressTo(ui.spectrum),
          { signal }
        ),
        apply: (result) => {
          ui.spectrum.compare = {
            ready: true,
            imageUrl: result.imageUrl,
            versions: result.versions,
            alignLoudness: result.alignLoudness
          };
        }
      });
    },
    /** 关闭：分析中则打断并退出；已完成则只收起窗口 */
    closeSpectrum() {
      if (ui.spectrum.loading) return actions.cancelSpectrum();
      ui.spectrum.minimized = false;
      ui.spectrum.open = false;
      return void 0;
    },
    /** 强制打断：立即丢弃在途结果并关闭（不等待分析线程跑完） */
    cancelSpectrum() {
      runSeq += 1;
      const run = activeRun;
      activeRun = null;
      try {
        run?.ctrl?.abort();
      } catch {
      }
      const s = ui.spectrum;
      s.loading = false;
      s.progress = "";
      s.error = "";
      s.minimized = false;
      s.open = false;
      s.result = null;
      s.compare = { ready: false, imageUrl: "", versions: [], alignLoudness: true };
    },
    /** 最小化：隐藏窗口，分析继续；已完成时保留结果 */
    minimizeSpectrum() {
      const s = ui.spectrum;
      if (!s.loading && !s.result && !s.compare?.ready) return;
      s.minimized = true;
      s.open = false;
    },
    expandSpectrum() {
      ui.spectrum.minimized = false;
      ui.spectrum.open = true;
    },
    /** 重新分析：以当前播放曲目为对象（上一首播完后下一首直接可核验） */
    reanalyzeSpectrum() {
      const playing = library.tracks.find((t2) => t2.key === ui.library.playingKey);
      if (playing) return actions.inspectTrack(playing);
      const last = ui.spectrum.lastTarget;
      if (last?.path) {
        ctx.toast?.info?.("当前没有正在播放的歌曲，重新分析上一次的对象");
        return actions.inspectTrack({ path: last.path, label: last.label, ext: last.ext });
      }
      ctx.toast?.info?.("当前没有正在播放的歌曲");
      return void 0;
    },
    exportImage(result) {
      try {
        const name = result?.file?.label || "频谱";
        saveDataUrl(`${safeName(name)}-频谱.png`, result?.imageUrl);
        ctx.toast?.success?.("图片已保存");
      } catch (error) {
        ctx.toast?.warning?.(error?.message || "导出失败");
      }
    },
    exportCompare(compare) {
      const versions = compare?.versions || [];
      if (!versions.length) return;
      saveCsv(
        "多文件对比.csv",
        ["文件", "体积(MB)", "声明规格", "筛查结论", "有效带宽(kHz)", "高频落差(dB)", "响度补偿(dB)", "路径"],
        versions.map((v) => [
          v.label,
          (v.bytes / 1048576).toFixed(1),
          v.declaredText || "未知",
          VERDICT_LABEL[v.screening?.verdict] || "—",
          (v.bandwidth / 1e3).toFixed(1),
          v.tilt === null || v.tilt === void 0 ? "" : v.tilt.toFixed(1),
          (v.loudnessShift || 0).toFixed(1),
          v.path
        ])
      );
    }
  };
  const deps = { ctx, ui, actions, analyzer, ffmpeg };
  ctx.ui.addPage({
    id: "audio-inspector",
    title: "本地音乐",
    icon: "tabler:wave-sine",
    order: 61,
    component: withErrorBoundary(createLibraryPage(deps), "本地音乐页"),
    sidebar: { section: "plugins", sectionTitle: "插件", order: 61 }
  });
  ctx.ui.teleport(createSpectrumDialog(deps), { id: "echo-inspector-dialog" });
  ctx.ui.teleport(createFfmpegDialog(deps), { id: "echo-ffmpeg-dialog" });
  await ffmpeg.detect();
  await library.load();
  ui.library.tracks = library.tracks;
  if (library.folders.length) ui.library.folder = library.folders[library.folders.length - 1];
  refreshView();
  const syncPlaying = () => {
    const snap = player.snapshot();
    ui.library.playingKey = snap.trackId ? String(snap.trackId) : "";
  };
  if (typeof ctx.events?.onTrackChange === "function") {
    ctx.events.onTrackChange(syncPlaying);
  }
  if (typeof ctx.events?.onPlaybackStateChange === "function") {
    ctx.events.onPlaybackStateChange(syncPlaying);
  }
  syncPlaying();
  runtime = { ctx, ui, analyzer, ffmpeg, actions, library, player, refreshView, matchTrackOnline };
  return runtime;
}
async function deactivate() {
  runtime = null;
}
function getRuntime() {
  return runtime;
}
export {
  activate,
  deactivate,
  getRuntime
};
