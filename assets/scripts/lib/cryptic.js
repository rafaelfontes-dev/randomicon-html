// conversão de bytes para caracteres ASCII
const toB64 = (bytes) => btoa(String.fromCharCode(...bytes));

// conversão de caracteres ASCII para valor numérico
const fromB64 = (b64) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));

export async function encryptWithPassword(text, password, saltSize, ivSize) {

    // esta função utiliza criptografia AES-GCM para criar, através de uma senha,
    // uma cadeia de caracteres que só conseguirá ser descriptografada pela mesma senha

    saltSize      = saltSize | 16;
    ivSize        = ivSize   | 12;

    // Salt que compõe o Nonce; gerado aleatoriamente
    const salt  = crypto.getRandomValues(new Uint8Array(saltSize));

    // IV explícito que compõe o Nonce; gerado aleatoriamente
    const iv    = crypto.getRandomValues(new Uint8Array(ivSize));

    const enc = new TextEncoder();

    const keyMaterial = await crypto.subtle.importKey(
        "raw", enc.encode(password), { name: "PBKDF2" }, false, ["deriveKey"]
    );

    // deriva uma chave com o Salt
    const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: salt, iterations: 100000, hash: "SHA-256" },
        keyMaterial, { name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]
    );
    
    // criptografa o texto usando a chave e o IV
    const cipherText = new Uint8Array( await crypto.subtle.encrypt(
        { name: "AES-GCM", iv: iv }, key, enc.encode(text)
     ) );
    
    // cria-se um pacote de bytes onde será armazenado sequencialmente o
    // Salt, IV e o texto criptografado
    const packed = new Uint8Array(salt.length + iv.length + cipherText.length);
    packed.set(salt, 0);
    packed.set(iv, salt.length);
    packed.set(cipherText, salt.length + iv.length);

    // retorna o pacote como uma cadeia de caracteres
    return toB64(packed);
}

export async function decryptWithPassword(b64, password, saltSize, ivSize) {

    // esta função decifra textos criptogrados com uma senha utilizando AES-GCM;
    // 'b64' é uma cadeia de caracteres que representa os bytes sequenciais do
    // Salt, IV e o texto criptografado, informações essenciais para revelar
    // o texto original

    saltSize      = saltSize | 16;
    ivSize        = ivSize   | 12;

    const bytes         = fromB64(b64);
    const salt          = bytes.slice(0, saltSize);
    const iv            = bytes.slice(saltSize, saltSize + ivSize);
    const cipherText    = bytes.slice(saltSize + ivSize);

    const enc = new TextEncoder();
    
    const keyMaterial = await crypto.subtle.importKey(
        "raw", enc.encode(password), { name: "PBKDF2" }, false, ["deriveKey"]
    );

    // deriva uma chave com o Salt
    const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: salt, iterations: 100000, hash: "SHA-256" },
        keyMaterial, { name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]
    );

    // descriptografa o texto com a chave e o IV
    const plainText = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: iv }, key, cipherText
    );

    return new TextDecoder().decode(plainText);
}