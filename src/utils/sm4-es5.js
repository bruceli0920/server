// sm4
'use strict'
var _createClass = (function() { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor) } } return function(Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor } }())
var _typeof = typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol' ? function(obj) { return typeof obj } : function(obj) { return obj && typeof Symbol === 'function' && obj.constructor === Symbol ? 'symbol' : typeof obj }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function') } }

/**
 * textEncoder/textDecoder
 */

(function() {
  /**
     * @description 补丁包:用来解决sm4中引用textEncoder和textDecoder在IE下不兼容的问题
     * @author cym
     * @Date 2020-09-08 16:45:19
     */

  if (undefined !== window.TextEncoder) {
    return
  }

  function _TextEncoder() {
    // --DO NOTHING
  }

  _TextEncoder.prototype.encode = function(s) {
    return unescape(encodeURIComponent(s)).split('').map(function(val) {
      return val.charCodeAt()
    })
  }

  function _TextDecoder() {
    // --DO NOTHING
  }

  _TextDecoder.prototype.decode = function(code_arr) {
    return decodeURIComponent(escape(String.fromCharCode.apply(null, code_arr)))
  }

  window.TextEncoder = _TextEncoder
  window.TextDecoder = _TextDecoder
})(undefined);

/**
 * base 64
 */
(function(r) {
  if ((typeof exports === 'undefined' ? 'undefined' : _typeof(exports)) === 'object' && typeof module !== 'undefined') {
    module.exports = r()
    window.base64js = r()
  } else {
    window.base64js = r()
  }
})(function() {
  var r, e, t
  return (function r(e, t, n) {
    function o(i, a) {
      if (!t[i]) {
        if (!e[i]) {
          var u = typeof require === 'function' && require
          if (!a && u) {
            return u(i, !0)
          }
          if (f) {
            return f(i, !0)
          }
          var d = new Error("Cannot find module '" + i + "'")
          throw d.code = 'MODULE_NOT_FOUND', d
        }
        var c = t[i] = { exports: {}}
        e[i][0].call(c.exports, function(r) {
          var t = e[i][1][r]
          return o(t || r)
        }, c, c.exports, r, e, t, n)
      }
      return t[i].exports
    }

    var f = typeof require === 'function' && require
    for (var i = 0; i < n.length; i++) {
      o(n[i])
    }
    return o
  }({
    '/': [function(r, e, t) {
      t.byteLength = c
      t.toByteArray = v
      t.fromByteArray = s
      var n = []
      var o = []
      var f = typeof Uint8Array !== 'undefined' ? Uint8Array : Array
      var i = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
      for (var a = 0, u = i.length; a < u; ++a) {
        n[a] = i[a]
        o[i.charCodeAt(a)] = a
      }
      o['-'.charCodeAt(0)] = 62
      o['_'.charCodeAt(0)] = 63

      function d(r) {
        var e = r.length
        if (e % 4 > 0) {
          throw new Error('Invalid string. Length must be a multiple of 4')
        }
        return r[e - 2] === '=' ? 2 : r[e - 1] === '=' ? 1 : 0
      }

      function c(r) {
        return r.length * 3 / 4 - d(r)
      }

      function v(r) {
        var e, t, n, i, a
        var u = r.length
        i = d(r)
        a = new f(u * 3 / 4 - i)
        t = i > 0 ? u - 4 : u
        var c = 0
        for (e = 0; e < t; e += 4) {
          n = o[r.charCodeAt(e)] << 18 | o[r.charCodeAt(e + 1)] << 12 | o[r.charCodeAt(e + 2)] << 6 | o[r.charCodeAt(e + 3)]
          a[c++] = n >> 16 & 255
          a[c++] = n >> 8 & 255
          a[c++] = n & 255
        }
        if (i === 2) {
          n = o[r.charCodeAt(e)] << 2 | o[r.charCodeAt(e + 1)] >> 4
          a[c++] = n & 255
        } else {
          if (i === 1) {
            n = o[r.charCodeAt(e)] << 10 | o[r.charCodeAt(e + 1)] << 4 | o[r.charCodeAt(e + 2)] >> 2
            a[c++] = n >> 8 & 255
            a[c++] = n & 255
          }
        }
        return a
      }

      function l(r) {
        return n[r >> 18 & 63] + n[r >> 12 & 63] + n[r >> 6 & 63] + n[r & 63]
      }

      function h(r, e, t) {
        var n
        var o = []
        for (var f = e; f < t; f += 3) {
          n = (r[f] << 16) + (r[f + 1] << 8) + r[f + 2]
          o.push(l(n))
        }
        return o.join('')
      }

      function s(r) {
        var e
        var t = r.length
        var o = t % 3
        var f = ''
        var i = []
        var a = 16383
        for (var u = 0, d = t - o; u < d; u += a) {
          i.push(h(r, u, u + a > d ? d : u + a))
        }
        if (o === 1) {
          e = r[t - 1]
          f += n[e >> 2]
          f += n[e << 4 & 63]
          f += '=='
        } else {
          if (o === 2) {
            e = (r[t - 2] << 8) + r[t - 1]
            f += n[e >> 10]
            f += n[e >> 4 & 63]
            f += n[e << 2 & 63]
            f += '='
          }
        }
        i.push(f)
        return i.join('')
      }
    }, {}]
  }, {}, []))('/')
})

/**
 * Crypt base
 */

var Crypt = (function() {
  function Crypt() {
    _classCallCheck(this, Crypt)
  }

  _createClass(Crypt, null, [{
    key: 'stringToArrayBufferInUtf8',
    value: function stringToArrayBufferInUtf8(str) {
      var TextEncoder = typeof window === 'undefined' ? require('util').TextEncoder : window.TextEncoder
      var encoder = new TextEncoder()
      return encoder.encode(str)
    }
  }, {
    key: 'utf8ArrayBufferToString',
    value: function utf8ArrayBufferToString(strBuffer) {
      var TextDecoder = typeof window === 'undefined' ? require('util').TextDecoder : window.TextDecoder
      var decoder = new TextDecoder('utf-8')
      return decoder.decode(strBuffer)
    }
  }, {
    key: 'arrayBufferToBase64',
    value: function arrayBufferToBase64(strBuffer) {
      return base64js.fromByteArray(strBuffer)
    }
  }, {
    key: 'base64ToArrayBuffer',
    value: function base64ToArrayBuffer(base64) {
      return base64js.toByteArray(base64)
    }
  }])

  return Crypt
}())

/**
 * SM4
 */

var UINT8_BLOCK = 16

var Sbox = [0xd6, 0x90, 0xe9, 0xfe, 0xcc, 0xe1, 0x3d, 0xb7, 0x16, 0xb6, 0x14, 0xc2, 0x28, 0xfb, 0x2c, 0x05, 0x2b, 0x67, 0x9a, 0x76, 0x2a, 0xbe, 0x04, 0xc3, 0xaa, 0x44, 0x13, 0x26, 0x49, 0x86, 0x06, 0x99, 0x9c, 0x42, 0x50, 0xf4, 0x91, 0xef, 0x98, 0x7a, 0x33, 0x54, 0x0b, 0x43, 0xed, 0xcf, 0xac, 0x62, 0xe4, 0xb3, 0x1c, 0xa9, 0xc9, 0x08, 0xe8, 0x95, 0x80, 0xdf, 0x94, 0xfa, 0x75, 0x8f, 0x3f, 0xa6, 0x47, 0x07, 0xa7, 0xfc, 0xf3, 0x73, 0x17, 0xba, 0x83, 0x59, 0x3c, 0x19, 0xe6, 0x85, 0x4f, 0xa8, 0x68, 0x6b, 0x81, 0xb2, 0x71, 0x64, 0xda, 0x8b, 0xf8, 0xeb, 0x0f, 0x4b, 0x70, 0x56, 0x9d, 0x35, 0x1e, 0x24, 0x0e, 0x5e, 0x63, 0x58, 0xd1, 0xa2, 0x25, 0x22, 0x7c, 0x3b, 0x01, 0x21, 0x78, 0x87, 0xd4, 0x00, 0x46, 0x57, 0x9f, 0xd3, 0x27, 0x52, 0x4c, 0x36, 0x02, 0xe7, 0xa0, 0xc4, 0xc8, 0x9e, 0xea, 0xbf, 0x8a, 0xd2, 0x40, 0xc7, 0x38, 0xb5, 0xa3, 0xf7, 0xf2, 0xce, 0xf9, 0x61, 0x15, 0xa1, 0xe0, 0xae, 0x5d, 0xa4, 0x9b, 0x34, 0x1a, 0x55, 0xad, 0x93, 0x32, 0x30, 0xf5, 0x8c, 0xb1, 0xe3, 0x1d, 0xf6, 0xe2, 0x2e, 0x82, 0x66, 0xca, 0x60, 0xc0, 0x29, 0x23, 0xab, 0x0d, 0x53, 0x4e, 0x6f, 0xd5, 0xdb, 0x37, 0x45, 0xde, 0xfd, 0x8e, 0x2f, 0x03, 0xff, 0x6a, 0x72, 0x6d, 0x6c, 0x5b, 0x51, 0x8d, 0x1b, 0xaf, 0x92, 0xbb, 0xdd, 0xbc, 0x7f, 0x11, 0xd9, 0x5c, 0x41, 0x1f, 0x10, 0x5a, 0xd8, 0x0a, 0xc1, 0x31, 0x88, 0xa5, 0xcd, 0x7b, 0xbd, 0x2d, 0x74, 0xd0, 0x12, 0xb8, 0xe5, 0xb4, 0xb0, 0x89, 0x69, 0x97, 0x4a, 0x0c, 0x96, 0x77, 0x7e, 0x65, 0xb9, 0xf1, 0x09, 0xc5, 0x6e, 0xc6, 0x84, 0x18, 0xf0, 0x7d, 0xec, 0x3a, 0xdc, 0x4d, 0x20, 0x79, 0xee, 0x5f, 0x3e, 0xd7, 0xcb, 0x39, 0x48]

var CK = [0x00070e15, 0x1c232a31, 0x383f464d, 0x545b6269, 0x70777e85, 0x8c939aa1, 0xa8afb6bd, 0xc4cbd2d9, 0xe0e7eef5, 0xfc030a11, 0x181f262d, 0x343b4249, 0x50575e65, 0x6c737a81, 0x888f969d, 0xa4abb2b9, 0xc0c7ced5, 0xdce3eaf1, 0xf8ff060d, 0x141b2229, 0x30373e45, 0x4c535a61, 0x686f767d, 0x848b9299, 0xa0a7aeb5, 0xbcc3cad1, 0xd8dfe6ed, 0xf4fb0209, 0x10171e25, 0x2c333a41, 0x484f565d, 0x646b7279]

var FK = [0xa3b1bac6, 0x56aa3350, 0x677d9197, 0xb27022dc]

var SM4 = (function() {
  function SM4(config) {
    _classCallCheck(this, SM4)

    var keyBuffer = Crypt.stringToArrayBufferInUtf8(config.key)
    if (keyBuffer.length !== 16) {
      throw new Error('key should be a 16 bytes string')
    }
    this.key = keyBuffer
    var ivBuffer = new Uint8Array(0)
    if (config.iv !== undefined && config.iv !== null) {
      ivBuffer = Crypt.stringToArrayBufferInUtf8(config.iv)
      if (ivBuffer.length !== 16) {
        throw new Error('iv should be a 16 bytes string')
      }
    }
    this.iv = ivBuffer
    this.mode = 'cbc'
    if (['cbc', 'ecb'].indexOf(config.mode) >= 0) {
      this.mode = config.mode
    }
    this.cipherType = 'base64'
    if (['base64', 'text'].indexOf(config.outType) >= 0) {
      this.cipherType = config.outType
    }
    this.encryptRoundKeys = new Uint32Array(32)
    this.spawnEncryptRoundKeys()
    this.decryptRoundKeys = Uint32Array.from(this.encryptRoundKeys)
    this.decryptRoundKeys.reverse()
  }

  _createClass(SM4, [{
    key: 'doBlockCrypt',
    value: function doBlockCrypt(blockData, roundKeys) {
      var xBlock = new Uint32Array(36)
      xBlock.set(blockData, 0)
      for (var i = 0; i < 32; i++) {
        xBlock[i + 4] = xBlock[i] ^ this.tTransform1(xBlock[i + 1] ^ xBlock[i + 2] ^ xBlock[i + 3] ^ roundKeys[i])
      }
      var yBlock = new Uint32Array(4)
      yBlock[0] = xBlock[35]
      yBlock[1] = xBlock[34]
      yBlock[2] = xBlock[33]
      yBlock[3] = xBlock[32]
      return yBlock
    }
  }, {
    key: 'spawnEncryptRoundKeys',
    value: function spawnEncryptRoundKeys() {
      var mk = new Uint32Array(4)
      mk[0] = this.key[0] << 24 | this.key[1] << 16 | this.key[2] << 8 | this.key[3]
      mk[1] = this.key[4] << 24 | this.key[5] << 16 | this.key[6] << 8 | this.key[7]
      mk[2] = this.key[8] << 24 | this.key[9] << 16 | this.key[10] << 8 | this.key[11]
      mk[3] = this.key[12] << 24 | this.key[13] << 16 | this.key[14] << 8 | this.key[15]
      var k = new Uint32Array(36)
      k[0] = mk[0] ^ FK[0]
      k[1] = mk[1] ^ FK[1]
      k[2] = mk[2] ^ FK[2]
      k[3] = mk[3] ^ FK[3]
      for (var i = 0; i < 32; i++) {
        k[i + 4] = k[i] ^ this.tTransform2(k[i + 1] ^ k[i + 2] ^ k[i + 3] ^ CK[i])
        this.encryptRoundKeys[i] = k[i + 4]
      }
    }
  }, {
    key: 'rotateLeft',
    value: function rotateLeft(x, y) {
      return x << y | x >>> 32 - y
    }
  }, {
    key: 'linearTransform1',
    value: function linearTransform1(b) {
      return b ^ this.rotateLeft(b, 2) ^ this.rotateLeft(b, 10) ^ this.rotateLeft(b, 18) ^ this.rotateLeft(b, 24)
    }
  }, {
    key: 'linearTransform2',
    value: function linearTransform2(b) {
      return b ^ this.rotateLeft(b, 13) ^ this.rotateLeft(b, 23)
    }
  }, {
    key: 'tauTransform',
    value: function tauTransform(a) {
      return Sbox[a >>> 24 & 0xff] << 24 | Sbox[a >>> 16 & 0xff] << 16 | Sbox[a >>> 8 & 0xff] << 8 | Sbox[a & 0xff]
    }
  }, {
    key: 'tTransform1',
    value: function tTransform1(z) {
      var b = this.tauTransform(z)
      var c = this.linearTransform1(b)
      return c
    }
  }, {
    key: 'tTransform2',
    value: function tTransform2(z) {
      var b = this.tauTransform(z)
      var c = this.linearTransform2(b)
      return c
    }
  }, {
    key: 'padding',
    value: function padding(originalBuffer) {
      if (originalBuffer === null) {
        return null
      }
      var paddingLength = UINT8_BLOCK - originalBuffer.length % UINT8_BLOCK
      var paddedBuffer = new Uint8Array(originalBuffer.length + paddingLength)
      paddedBuffer.set(originalBuffer, 0)
      paddedBuffer.fill(paddingLength, originalBuffer.length)
      return paddedBuffer
    }
  }, {
    key: 'dePadding',
    value: function dePadding(paddedBuffer) {
      if (paddedBuffer === null) {
        return null
      }
      var paddingLength = paddedBuffer[paddedBuffer.length - 1]
      var originalBuffer = paddedBuffer.slice(0, paddedBuffer.length - paddingLength)
      return originalBuffer
    }
  }, {
    key: 'uint8ToUint32Block',
    value: function uint8ToUint32Block(uint8Array) {
      var baseIndex = arguments.length <= 1 || arguments[1] === undefined ? 0 : arguments[1]

      var block = new Uint32Array(4)
      block[0] = uint8Array[baseIndex] << 24 | uint8Array[baseIndex + 1] << 16 | uint8Array[baseIndex + 2] << 8 | uint8Array[baseIndex + 3]
      block[1] = uint8Array[baseIndex + 4] << 24 | uint8Array[baseIndex + 5] << 16 | uint8Array[baseIndex + 6] << 8 | uint8Array[baseIndex + 7]
      block[2] = uint8Array[baseIndex + 8] << 24 | uint8Array[baseIndex + 9] << 16 | uint8Array[baseIndex + 10] << 8 | uint8Array[baseIndex + 11]
      block[3] = uint8Array[baseIndex + 12] << 24 | uint8Array[baseIndex + 13] << 16 | uint8Array[baseIndex + 14] << 8 | uint8Array[baseIndex + 15]
      return block
    }
  }, {
    key: 'encrypt',
    value: function encrypt(plaintext) {
      var plainByteArray = Crypt.stringToArrayBufferInUtf8(plaintext)
      var padded = this.padding(plainByteArray)
      var blockTimes = padded.length / UINT8_BLOCK
      var outArray = new Uint8Array(padded.length)
      if (this.mode === 'cbc') {
        if (this.iv === null || this.iv.length !== 16) {
          throw new Error('iv error')
        }
        var chainBlock = this.uint8ToUint32Block(this.iv)
        for (var i = 0; i < blockTimes; i++) {
          var roundIndex = i * UINT8_BLOCK
          var block = this.uint8ToUint32Block(padded, roundIndex)
          chainBlock[0] = chainBlock[0] ^ block[0]
          chainBlock[1] = chainBlock[1] ^ block[1]
          chainBlock[2] = chainBlock[2] ^ block[2]
          chainBlock[3] = chainBlock[3] ^ block[3]
          var cipherBlock = this.doBlockCrypt(chainBlock, this.encryptRoundKeys)
          chainBlock = cipherBlock
          for (var l = 0; l < UINT8_BLOCK; l++) {
            outArray[roundIndex + l] = cipherBlock[parseInt(l / 4)] >> (3 - l) % 4 * 8 & 0xff
          }
        }
      } else {
        for (var _i = 0; _i < blockTimes; _i++) {
          var _roundIndex = _i * UINT8_BLOCK
          var _block = this.uint8ToUint32Block(padded, _roundIndex)
          var _cipherBlock = this.doBlockCrypt(_block, this.encryptRoundKeys)
          for (var _l = 0; _l < UINT8_BLOCK; _l++) {
            outArray[_roundIndex + _l] = _cipherBlock[parseInt(_l / 4)] >> (3 - _l) % 4 * 8 & 0xff
          }
        }
      }
      if (this.cipherType === 'base64') {
        return Crypt.arrayBufferToBase64(outArray)
      } else {
        return Crypt.utf8ArrayBufferToString(outArray)
      }
    }
  }, {
    key: 'decrypt',
    value: function decrypt(ciphertext) {
      var cipherByteArray = new Uint8Array()
      if (this.cipherType === 'base64') {
        cipherByteArray = Crypt.base64ToArrayBuffer(ciphertext)
      } else {
        cipherByteArray = Crypt.stringToArrayBufferInUtf8(ciphertext)
      }
      var blockTimes = cipherByteArray.length / UINT8_BLOCK
      var outArray = new Uint8Array(cipherByteArray.length)
      if (this.mode === 'cbc') {
        if (this.iv === null || this.iv.length !== 16) {
          throw new Error('iv error')
        }
        var chainBlock = this.uint8ToUint32Block(this.iv)
        for (var i = 0; i < blockTimes; i++) {
          var roundIndex = i * UINT8_BLOCK
          var block = this.uint8ToUint32Block(cipherByteArray, roundIndex)
          var plainBlockBeforeXor = this.doBlockCrypt(block, this.decryptRoundKeys)
          var plainBlock = new Uint32Array(4)
          plainBlock[0] = chainBlock[0] ^ plainBlockBeforeXor[0]
          plainBlock[1] = chainBlock[1] ^ plainBlockBeforeXor[1]
          plainBlock[2] = chainBlock[2] ^ plainBlockBeforeXor[2]
          plainBlock[3] = chainBlock[3] ^ plainBlockBeforeXor[3]
          chainBlock = block
          for (var l = 0; l < UINT8_BLOCK; l++) {
            outArray[roundIndex + l] = plainBlock[parseInt(l / 4)] >> (3 - l) % 4 * 8 & 0xff
          }
        }
      } else {
        for (var _i2 = 0; _i2 < blockTimes; _i2++) {
          var _roundIndex2 = _i2 * UINT8_BLOCK
          var _block2 = this.uint8ToUint32Block(cipherByteArray, _roundIndex2)
          var _plainBlock = this.doBlockCrypt(_block2, this.decryptRoundKeys)
          for (var _l2 = 0; _l2 < UINT8_BLOCK; _l2++) {
            outArray[_roundIndex2 + _l2] = _plainBlock[parseInt(_l2 / 4)] >> (3 - _l2) % 4 * 8 & 0xff
          }
        }
      }
      var depaddedPlaintext = this.dePadding(outArray)
      return Crypt.utf8ArrayBufferToString(depaddedPlaintext)
    }
  }])

  return SM4
}())

module.exports = SM4
