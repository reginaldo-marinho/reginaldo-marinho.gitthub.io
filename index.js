export function transformarJson(obj, nomePropriedade = "root") {
    const resultado = {
        name: nomePropriedade
    };

    if (obj === null || typeof obj !== "object") {
        resultado.value = obj;
        return resultado;
    }

    if (Array.isArray(obj)) {
        resultado.children = obj.map((item, index) =>
            transformarJson(item, `item${index}`)
        );

        return resultado;
    }
    
    const propriedades = Object.keys(obj);

    if (propriedades.length > 0) {
        resultado.children = propriedades.map((prop) =>
            transformarJson(obj[prop], prop)
        );
    }

    return resultado;
}