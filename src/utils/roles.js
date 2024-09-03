// 校验手机号
function verifyMobile() {
    const validateMobile = (rule, value, callback) => {
        if (!/^1(3|4|5|6|7|8)\d{9}$/.test(value) && value != "" && value != undefined) {
            callback(new Error("请输入正确的手机号"));
        } else {
            callback();
        }
    }
    return validateMobile
}

// 校验邮箱
function verifyEmail() {
    const validateEmail = (rule, value, callback) => {
        if (!/^([a-zA-Z0-9]+[-_.]?)+@[a-zA-Z0-9]+.[a-z]+$/.test(value) && value != "" && value != undefined) {
            callback(new Error("请输入正确的邮箱"));
        } else {
            callback();
        }
    };
    return validateEmail
}



// 校验电话
function verifyPhone() {
    const validatePhone = (rule, value, callback) => {
        if (!/^0\d{2,3}-?\d{7,8}$/.test(value) && value != "" && value != undefined) {
            callback(new Error("请输入正确的电话"));
        } else {
            callback();
        }
    };
    return validatePhone
}

// 保留两位有效数字
function point(val) {
    let temp = /^\d+\.?\d{0,2}$/;
    let flag = val
    flag = flag.replace(/[^\d.]/g, "");  //清除“数字”和“.”以外的字符
    flag = flag.replace(/^\./g, "");  //验证第一个字符是数字而不是.
    flag = flag.replace(/\.{2,}/g, "."); //只保留第一个. 清除多余的
    if (!temp.test(flag)) {
        return flag.substr(0, flag.length - 1)
    } else {
        return flag
    }
}

export {
    verifyMobile,
    verifyEmail,
    verifyPhone,
    point
}