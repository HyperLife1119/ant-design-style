import { theme } from 'antd';

const { initComponentToken, initInputToken } = await import('antd/lib/input/style/token');
const { prepareComponentToken } = await import('antd/lib/button/style/token');

const designToken = theme.getDesignToken({
  token: { colorPrimary: '#eb2f96', },
  algorithm: theme.defaultAlgorithm
})

console.log(initComponentToken(designToken));
console.log(initInputToken(designToken));
