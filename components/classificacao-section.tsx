export function ClassificacaoSection() {
  return (
    <section id="classificacao" className="py-20 text-white bg-black">
      <div className="container px-4 mx-auto">
        <h2 className="mb-8 text-4xl font-bold text-center">Classificação da Temporada</h2>

        {/* Exemplo de tabela de classificação */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border border-collapse border-gray-600">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3 border border-gray-700">#</th>
                <th className="p-3 border border-gray-700">Piloto</th>
                <th className="p-3 border border-gray-700">Equipe</th>
                <th className="p-3 border border-gray-700">Pontos</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border border-gray-700">1</td>
                <td className="p-3 border border-gray-700">Di Rangel</td>
                <td className="p-3 border border-gray-700">RedSpeed</td>
                <td className="p-3 border border-gray-700">150</td>
              </tr>
              <tr>
                <td className="p-3 border border-gray-700">2</td>
                <td className="p-3 border border-gray-700">Heitor Monaco</td>
                <td className="p-3 border border-gray-700">ThunderDrive</td>
                <td className="p-3 border border-gray-700">138</td>
              </tr>
              {/* Adicione mais linhas conforme necessário */}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
