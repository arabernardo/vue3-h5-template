// 假设设计稿尺寸为1920*1080（做之前一定问清楚UI设计稿的尺寸）

// 	即：
// 	网页宽度=1920px
// 	网页高度=1080px

// 	我们都知道
// 	网页宽度=100vw
// 	网页宽度=100vh

// 	所以，在1920x*1080px的屏幕分辨率下

// 	1920px = 100vw

// 	1080px = 100vh

// 	这样一来，以一个宽300px和200px的div来说，其作所占的宽高，以vw和vh为单位，计算方式如下:

// 	vwDiv = (300px / 1920px ) * 100vw
// 	vhDiv = (200px / 1080px ) * 100vh

// 	所以，就在1920*1080的屏幕分辨率下，计算出了单个div的宽高

// import styleUtil from './src/utils/styleUtil.js'

// let oDiv = document.createElement('div')
// oDiv.style.width = styleUtil.px2vw(300)
// oDiv.style.height = styleUtil.px2vh(200)
// oDiv.style.margin = styleUtil.px2vh(20)

//定义设计稿的宽高
//iphone 14 pro maxx
const designWidth = 430
const designHeight = 932

const styleUtil = {
	// px转vw
	px2vw: (_px: number) => {
		return (_px * 100.0) / designWidth + 'vw'
	},
	// px转vh
	px2vh: (_px: number) => {
		return (_px * 100.0) / designHeight + 'vh'
	}
}

export default styleUtil
