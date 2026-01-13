<script>
  import Scaffold from '@layout/Scaffold.svelte';
  import Center from '@layout/Center.svelte';
  import Column from '@layout/Column.svelte';
  import Text from '@atoms/Text.svelte';
  import SizedBox from '@layout/SizedBox.svelte';
  import Button from '@atoms/Button.svelte';
  import logoSvg from '../assets/isologo-vector.svg';
  import imageWelcome from '../assets/welcome-guard-logo.png';
</script>

<Scaffold>
  <Center>
    <Column align="center" justify="center" gap="16px" padding="16px">
      <Text size="24px" weight="600" color="var(--color-neutral-100)">Hola mundo beta</Text>
      <img src={logoSvg} alt="Logo" width="100px" height="100px" />
      <img src={imageWelcome} alt="Logo" width="60%" />
      <Text size="16px" weight="400" color="var(--color-neutral-100)">Bienvenido a la app de Condaty Guardia</Text>
      <Button variant="primary" size="large" fullWidth={true}>
        Iniciar sesión
      </Button>
    </Column>
  </Center>
</Scaffold>
