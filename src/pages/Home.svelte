<script>
  import Scaffold from '@layout/Scaffold.svelte';
  import Center from '@layout/Center.svelte';
  import Column from '@layout/Column.svelte';
  import Text from '@atoms/Text.svelte';
  import logoSvg from '../assets/isologo-vector.svg';
  import SizedBox from '@layout/SizedBox.svelte';
</script>

<Scaffold>
  <Center>
    <Column align="center" justify="center">
      <Text size="24px" weight="600" color="var(--color-neutral-100)">Hola mundo beta</Text>
      <SizedBox height="16px" />
      <img src={logoSvg} alt="Logo" width="100px" height="100px" />
      <SizedBox height="16px" />
      <Text size="16px" weight="400" color="var(--color-neutral-100)">Bienvenido a la app de Condaty Guardia</Text>
    </Column>
  </Center>
</Scaffold>
