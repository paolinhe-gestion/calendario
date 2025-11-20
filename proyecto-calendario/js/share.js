export function initShareButtons(){
    document.querySelector('.fab-email').onclick = ()=>{
        const htmlContent = document.documentElement.outerHTML;
        const blob = new Blob([htmlContent],{type:'text/html'});
        const url = URL.createObjectURL(blob);
        window.open(`mailto:?subject=Mi calendario pastel&body=Descarga el HTML: ${url}`);
    };

    document.getElementById('fabWhatsapp').onclick = ()=>{
        const htmlContent = document.documentElement.outerHTML;
        const encoded = encodeURIComponent(htmlContent);
        window.open(`https://wa.me/?text=${encoded}`);
    };
}
