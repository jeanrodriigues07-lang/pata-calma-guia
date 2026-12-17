import { useBreed } from "@/context/BreedContext";
import { ADV_BLOCK_IMAGES } from "@/data/images";
import { BONUSES } from "@/data/bonuses";
import { PRICE, PRODUCT_NAME, BONUS_TOTAL } from "@/config";
import NumberedBlock from "./NumberedBlock";

export default function Blocks() {
  const { breed, seuCao, SeuCao, cao } = useBreed();
  const hackNome = breed ? `do ${breed.nome}` : "da Raça";
  const tutoresDe = breed ? `tutores de ${breed.nome}` : "tutores";

  return (
    <div className="mt-[44px] flex flex-col gap-[50px] md:mt-[50px] md:gap-[50px]">
      <NumberedBlock
        n={1}
        eager
        image={ADV_BLOCK_IMAGES[0]}
        alt="Cão pulando em uma visita na porta de casa"
        title={<>O “Tubarão de Terra” Que Te Faz Passar Vergonha</>}
      >
        <p>
          {SeuCao} fofo vira uma fera descontrolada,{" "}
          <strong>pulando como um urso sempre que conhece alguém novo?</strong>
        </p>
        <p>
          As mordidas, os pulos e o comportamento intenso podem <strong>te fazer passar vergonha,</strong>{" "}
          <em>principalmente quando você não consegue controlá-lo.</em>
        </p>
        <p>
          As pessoas começam a achar que <strong>{seuCao} é simplesmente “ruim”,</strong> mesmo você sabendo que{" "}
          <em>ele não é..</em>
        </p>
        <p>
          <strong>Mas a verdade é esta..</strong>
        </p>
        <p>
          Ele não está tentando machucar ninguém, só está empolgado demais e o{" "}
          <strong>cérebro dele não sabe como parar.</strong>
        </p>
        <p>
          O {PRODUCT_NAME} mostra como ensinar {seuCao} a parar e se acalmar, para que ele não{" "}
          <strong>
            <em>machuque você, nem mais ninguém.</em>
          </strong>
        </p>
      </NumberedBlock>

      <NumberedBlock
        n={2}
        image={ADV_BLOCK_IMAGES[1]}
        alt="Tutora saindo de casa enquanto o cão observa ansioso"
        title={<>O “Cão Chiclete” Que Rouba Sua Liberdade</>}
      >
        <p>
          Você sente um aperto de culpa <strong>toda vez que pega as chaves?</strong>
        </p>
        <p>
          <em>{breed ? `${breed.plural} criam` : "Muitos cães criam"} um vínculo fortíssimo com seus tutores.</em>
        </p>
        <p>
          Quando você sai, <strong>ele entra em pânico, chora, late e destrói a casa.</strong>
        </p>
        <p>
          É aqui que muitos tutores chegam ao limite e dizem: <strong>“Eu não aguento mais.”</strong>
        </p>
        <p>
          Nosso web app mostra o passo a passo exato para <strong>curar essa ansiedade de separação.</strong>
        </p>
        <p>
          {SeuCao} finalmente aprende a se sentir seguro, para tirar uma{" "}
          <strong>soneca calma e feliz enquanto você está fora,</strong>{" "}
          <em>salvando a sua paz e a sua casa.</em>
        </p>
      </NumberedBlock>

      <NumberedBlock
        n={3}
        image={ADV_BLOCK_IMAGES[2]}
        alt="Cão com a pelagem embolada sendo escovado"
        title={<>A Vergonha (e a Culpa) da Tosa “Máquina Zero”</>}
      >
        <p>
          Você queria aquele <strong>pelo lindo e macio, certo?</strong>
        </p>
        <p>
          Mas a pelagem <strong>embola rápido</strong> e, quando você leva ao banho e tosa,{" "}
          <strong>
            é julgado, paga taxa extra de desembolo e recebe de volta um cão pelado e tremendo.
          </strong>
        </p>
        <p>
          <em>A culpa de vê-lo tão triste e “careca” é horrível.</em>
        </p>
        <p>
          O web app te entrega o segredo fácil da{" "}
          <strong>
            <em>escovação de 5 minutos que acaba com os nós dolorosos.</em>
          </strong>
        </p>
        <p>
          Você <strong>mantém a pelagem bonita, foge das taxas extras e nunca mais vê aquele olhar de culpa depois da tosa.</strong>
        </p>
      </NumberedBlock>

      <NumberedBlock
        n={4}
        image={ADV_BLOCK_IMAGES[3]}
        alt="Cão roubando comida da mesa da cozinha"
        title={<>O “Ladrão de Mesa” e as Contas de R$ 1.500 no Veterinário</>}
      >
        <p>
          Muitos cães viram <strong>especialistas em subir na bancada</strong> e roubar comida{" "}
          <strong>direto da sua mesa.</strong>
        </p>
        <p>
          <em>Isso não é só irritante, é muito perigoso.</em>
        </p>
        <p>
          Comer alimentos tóxicos ou engolir o que não deve leva a{" "}
          <strong>idas assustadoras de R$ 1.500+ ao pronto-socorro veterinário de madrugada.</strong>
        </p>
        <p>
          O web app ensina como acabar com o <em>“ladrão de mesa”</em> e acalmar o estômago sensível de {seuCao}, para
          você <strong>parar de se preocupar com o que ele acabou de comer.</strong>
        </p>
      </NumberedBlock>

      <NumberedBlock
        n={5}
        image={ADV_BLOCK_IMAGES[4]}
        alt="Cão jovem puxando a guia durante o passeio"
        title={<>“Isso Passa Com a Idade” É Um Mito</>}
      >
        <p>
          Muitos tutores acham que a energia descontrolada, os puxões na guia, a “surdez seletiva”, os pulos e as
          mordidas são{" "}
          <strong>
            <em>só uma fase de adolescente.</em>
          </strong>
        </p>
        <p>
          Eles torcem para que {seuCao} <strong>“cresça e passe”, mas não passa.</strong>
        </p>
        <p>
          <strong>Ele cresce JUNTO com o problema.</strong>
        </p>
        <p>
          {breed ? (
            <>
              O {breed.nome} tem <em>{breed.traco}</em>, e o cérebro de cada raça é diferente.
            </>
          ) : (
            <>O cérebro de cada raça é diferente, por isso o adestramento genérico não funciona.</>
          )}{" "}
          Se você não usar agora o nosso <strong>“Hack do Cérebro {hackNome}”</strong> para canalizar essa energia,{" "}
          <em>esses</em> <strong>maus hábitos viram permanentes.</strong>
        </p>
        <p>
          É por isso que veterinários recomendam este guia <strong>antes que o comportamento piore!</strong>
        </p>
      </NumberedBlock>

      <NumberedBlock
        n={6}
        image={ADV_BLOCK_IMAGES[5]}
        alt="Colagem com fotos de tutores felizes e seus cães"
        title={<>Aprovado Por Mais de 15.000 Tutores Que Quase Desistiram</>}
      >
        <p>
          Você não é {breed ? `o primeiro tutor de ${breed.nome}` : "o primeiro tutor"} exausto a chegar neste ponto
          <strong>, e não está sozinho.</strong>
        </p>
        <p>
          <strong>Mais de 15.000 tutores</strong> já usaram o {PRODUCT_NAME} para sair do{" "}
          <strong>estresse, dos roxos e da vergonha... para a calma, a confiança e o controle.</strong>
        </p>
      </NumberedBlock>

      <NumberedBlock
        n={7}
        image={ADV_BLOCK_IMAGES[6]}
        alt="Guia Completo de Adestramento por Raça com os bônus inclusos"
        title={<>É Acessível, Prático e Custa Menos Que 1 Consulta no Veterinário</>}
      >
        <p>
          A maioria dos {tutoresDe} <strong>gasta milhares de reais</strong> tentando resolver exatamente esses
          problemas.
        </p>
        <p>
          Pagam adestradores particulares caríssimos, <strong>taxas de R$ 150 de desembolo</strong> no banho e tosa
          ou <strong>contas enormes no veterinário</strong> por embalagens, chocolate ou{" "}
          <strong>qualquer outra coisa que ele conseguiu engolir.</strong>
        </p>
        <p>
          O {PRODUCT_NAME} custa <strong>só {PRICE},</strong> é um web app de acesso imediato pelo celular e
          computador, e te dá tudo o que você precisa para <em>evitar essas dores de cabeça.</em>
        </p>
        <p>
          Por menos que o preço de um brinquedo novo, você ganha paz de <strong>espírito e um {cao} mais feliz e calmo.</strong>
        </p>
        <p>
          E MAIS: por tempo limitado, você também leva{" "}
          <strong>{BONUS_TOTAL} em bônus GRÁTIS aprovados por veterinários, incluindo:</strong>
        </p>
        <ul className="mb-[28px] list-none">
          {[BONUSES[0], BONUSES[2], BONUSES[1], BONUSES[3], BONUSES[4]].map((b) => (
            <li key={b.name}>
              <span aria-hidden="true">{b.emoji}</span> {b.name}{" "}
              <strong>
                <em>(Valor {b.value})</em>
              </strong>
            </li>
          ))}
        </ul>
        <p>
          <strong>Tudo por apenas {PRICE}..</strong>
        </p>
      </NumberedBlock>
    </div>
  );
}
