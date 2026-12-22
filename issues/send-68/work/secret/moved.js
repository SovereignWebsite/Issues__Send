// The first version made links that carry the secret after the #. The new page still opens them, so the part after the # goes along.
// It stays in the browser: the part after a # is never sent to a server.
location.replace(new URL('../../../send-209/work/secret/', location.href).href + location.hash)
