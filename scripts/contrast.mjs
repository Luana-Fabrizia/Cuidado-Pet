const linear = n => (n /= 255) <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
const luminance = h => h.replace('#','').match(/../g).map(x => linear(parseInt(x,16))).reduce((a,x,i) => a + x * [.2126,.7152,.0722][i],0);
for (const [a,b] of [['#172033','#F8FAFC'],['#FFFFFF','#116B6B'],['#FFFFFF','#2563A6'],['#172033','#F59E5B']]) {
  const values = [luminance(a),luminance(b)].sort((x,y)=>y-x);
  const ratio = (values[0]+.05)/(values[1]+.05);
  console.log(`${a} / ${b}: ${ratio.toFixed(2)}:1 ${ratio>=4.5?'PASSOU':'FALHOU'}`);
  if(ratio<4.5) process.exitCode=1;
}
