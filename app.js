
function calc(){
  const rate = Number(document.getElementById("rate").value);
  const ratio = Number(document.getElementById("ratio").value);
  const hour = Number(document.getElementById("hour").value);
  const renal = document.getElementById("renal").value;
  const ampMode = document.querySelector('input[name="amp"]:checked').value;

  const totalMcg = rate * hour;

  const mcgPerMl = ratio;
  const mlPerBottle = 100;
  const mcgPerBottle = mcgPerMl * mlPerBottle;

  const bottles = Math.ceil(totalMcg / mcgPerBottle);
  const totalMcgPrepared = bottles * mcgPerBottle;

  let bigAmp = 0;
  let smallAmp = 0;

  if (ampMode === "L") {
    bigAmp = Math.ceil(totalMcgPrepared / 500);
  } else if (ampMode === "S") {
    smallAmp = Math.ceil(totalMcgPrepared / 100);
  } else {
    bigAmp = Math.floor(totalMcgPrepared / 500);
    const remain = totalMcgPrepared - (bigAmp * 500);
    smallAmp = Math.ceil(remain / 100);
  }

  let renalNote = "";
  if (renal === "ckd") {
    renalNote = "<br><b>Renal note:</b> แนะนำเริ่มขนาดต่ำ เฝ้าระวัง sedation / RR";
  }

  document.getElementById("result").innerHTML = `
  <b>สรุปการเตรียมยา</b><br>
  Rate: ${rate} mcg/hr<br>
  ใช้ทั้งหมด: ${totalMcg} mcg<br>
  เตรียม ${bottles} ขวด (100 ml/ขวด)<br>
  รวม fentanyl ${totalMcgPrepared} mcg<br><br>
  Amp ใหญ่ (500 mcg): ${bigAmp} amp<br>
  Amp เล็ก (100 mcg): ${smallAmp} amp
  ${renalNote}
  `;
}
