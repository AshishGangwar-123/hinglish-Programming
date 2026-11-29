const KEYWORDS={
     maano: "let", 
     pakka: "const",
    agar: "if", 
    warna: "else",
    jabtak: "while", 
    dohrao: "for", 
    ruko: "break", 
    agla: "continue",
    kaam: "function", 
    wapas: "return",
    sach: "true", 
    jhoot: "false", 
    khali: "null",
    aur: "&&", 
    ya: "||", 
    nahi: "!",
    koshish: "try",
    pakdo: "catch",
    aakhir: "finally",
    fenko: "throw",
    naya: "new",
};
function transpiler(src){
    let out=src;
    for (const [hinglish,js] of Object.entries(KEYWORDS)){
    //   console.log([hinglish,js])
      out=out.replaceAll(hinglish,js);
    //   console.log(out);
    }
    return out;
}

const code = `maanobhai x = 5
agar (x > 3) { console.log("agar x bada hai") }`;

console.log(transpiler(code));