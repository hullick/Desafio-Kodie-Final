import { provideRouter } from '@angular/router';
import { renderizar } from '../../../testing/renderizar';
import { POLITICA_VERSAO } from '../../core/dominio/politica';
import { PrivacidadePage } from './privacidade.page';

describe('PrivacidadePage (R-05.4)', () => {
  it('informa o cookie de sessão, o IP e o navegador da sessão e o que fica no aparelho', async () => {
    const r = await renderizar(PrivacidadePage, {}, [provideRouter([])]);
    const texto = r.texto();
    expect(texto).toContain('Cookies e dados no aparelho');
    expect(texto).toContain('um único cookie');
    expect(texto).toContain('7 dias');
    expect(texto).toContain('o IP e o navegador');
    expect(texto).toContain('ocultar ou mostrar valores');
    expect(texto).toContain('Não usamos cookies de terceiros');
  });

  it('mostra a versão atual da política, a mesma aceita no cadastro', async () => {
    const r = await renderizar(PrivacidadePage, {}, [provideRouter([])]);
    expect(r.texto()).toContain(`Política versão ${POLITICA_VERSAO}.`);
  });
});
