# A broken connection, in whole sentences

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../../../send-581/README.md) / [send-608: Keep picture and PDF retry messages in Portuguese on /pt/learn/letters/](../../README.md)<br>
> **[Comment on issue #608](https://github.com/SovereignWebsite/Issues__Send/issues/608)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-608/)<br>
> Pages: **work/cl-2.send.conductor/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. [The patch](no-answer.patch), for `send-233-join` df3803b6.

| Where | In English | In Portuguese |
|---|---|---|
| a picture of /learn/letters/, and its button to try again | We got no answer, so the picture did not come. Its words are here. | Não tivemos resposta, por isso a imagem não veio. As palavras dela estão aqui. |
| the PDF there, a file of /examples/, a film of /admin/media/ | We got no answer, so it did not come. Look if your internet works, and press again. | Não tivemos resposta, por isso não veio. Vê se tens internet, e carrega outra vez. |

- It asks `noAnswer()` of ui.js, which was there already. Every other error keeps its own sentence, such as a file that is not the one on our list
- **Who has another server in Settings** still reads that these files are on ours, and not this sentence, as before
- **The new test,** in Portuguese and in English: the connection breaks on picture 17, "again" with the keyboard, the PDF. The whole sentence is compared, the place and the focus stay, and when the answer is back, picture and PDF come

**Checked:** letters_page (22), media (13), lang parts way (13) and list (4), and the gate. **Not checked:** a real phone that loses its connection.
