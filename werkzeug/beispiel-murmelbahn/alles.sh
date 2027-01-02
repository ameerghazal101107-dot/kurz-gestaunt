# zwei Rechner teilen sich die Abschnitte; fertige werden uebersprungen
w=$1;N=$(node -e "console.log(Math.round(require('./plan.json').END*30))");i=0
for((a=0;a<N;a+=250));do if [ $((i%2)) = $w ];then b=$((a+250));o=$(printf 't%05d.mp4' $a);[ -f teil/$o ]||{ node run.js film $a $b $o && mv $o teil/$o; };fi;i=$((i+1));done;echo fertig $w
