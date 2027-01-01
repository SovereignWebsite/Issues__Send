// Node 24. Reads only the four pinned #1393 trial sources. No packages to install.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const folder=process.argv[2]
function source(path,digest){
 const text=readFileSync(join(folder,path),'utf8').replace(/\r\n/g,'\n')
 assert.equal(createHash('sha256').update(text).digest('hex'),digest,'Expected '+path+' from #1393 at 93325c6c')
 return text
}
const page=source('page.mjs','3ddebba751fe2e62bf9bff5302fbca440035a3cc872ff9c4ec5dd8b9cbf58c02')
const pdf=source('make-pdf.mjs','5416d536825225d6f3cf95637823d14852549b55adfb055171f6deb7e6e69907')
const web=source('web-page.mjs','e4433def095445896266c68275c806a83bb9cd7c756117ab86aecaaeb593aeb9')
const vendor='vendor/marked.esm.js'
source(vendor,'bf0068ef0cdeb934b4326fb2aa4fa76ef590537d967b24b9a9dd3bac38420371')
const {marked}=await import(pathToFileURL(join(folder,vendor)))
assert(page.includes("tokens: marked.lexer($('words').value)"))

// Isolate the actual inline converters without loading the page, fonts or PDFKit.
const definition=(s,prefix)=>s.split('\n').find(l=>l.startsWith(prefix))
function section(s,start,end){
 const i=s.indexOf(start),j=s.indexOf(end,i)
 assert(i>=0&&j>i)
 return s.slice(i,j)
}
const metrics={font(){return this},fontSize(){return this},widthOfString:s=>s.length}
const pdfLines=new Function('L','doc','inFonts',[
 definition(pdf,'const plain ='),
 section(pdf,'    const inline =','    const even ='),
 'return tokens => lay(inline(tokens),1000,12).map(line=>line.map(bit=>bit.text).join("")).join("\\n")'
].join('\n'))({body:'sans'},metrics,text=>[{text,font:'dummy'}])
const htmlPieces=new Function('h',[
 definition(web,'const safe ='),
 section(web,'    const inline =','    let level ='),
 'return inline'
].join('\n'))(tag=>{assert.equal(tag,'br');return '\n'})
function paragraphs(input,keep){
 const blocks=keep?marked.lexer(input,{gfm:true,breaks:true}):marked.lexer(input)
 return blocks.filter(b=>b.type!=='space').map(b=>{
  assert.equal(b.type,'paragraph')
  const lines=pdfLines(b.tokens)
  // Single newlines inside ordinary text nodes collapse in normal HTML flow.
  const text=htmlPieces(b.tokens).map(s=>s==='\n'?s:s.replace(/\s+/g,' ')).join('')
  assert.equal(lines,text)
  return lines
 })
}
const letters=[
 ['Island Museum\nPier Seven\nBlue Bay','Doors open at ten.','Best wishes,\nPip'],
 ['Museu da Ilha\nCais Sete\nBaía Azul','Abrimos às dez.','Um abraço,\nLuz']
]
for(const letter of letters)for(const eol of ['\n','\r\n']){
 const text=letter.join('\n\n').replaceAll('\n',eol)
 const folded=letter.map(p=>p.replaceAll('\n',' '))
 assert.deepEqual(paragraphs(text,false),folded)
 assert.deepEqual(paragraphs(text,true),letter)
 assert.deepEqual(paragraphs(text,false),folded)
}
for(const keep of [false,true]){
 assert.deepEqual(paragraphs('Pier seven  \nBlue Bay',keep),['Pier seven\nBlue Bay'])
 assert.deepEqual(paragraphs('One long\nsentence.',keep),[keep?'One long\nsentence.':'One long sentence.'])
}
console.log('EN and PT, LF and CRLF: 3+1+2 lines with the option, 1+1+1 by default. Both paths agree.')
console.log('Explicit breaks, wrapped prose and switching back passed. No actual PDF or browser rendering.')
