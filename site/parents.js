{
  const LAB_ADDRESS = 'https://lab.maramelchiori.it/';
  const { Azione, Cornice, Incorporato, ParentsArea, TopPet } = window;

  const pauseGame = () => {
    Cornice.releaseKeys();
    Azione.releaseKeys();
    Incorporato.pausa = true;
    TopPet.suspendSound();
  };

  const resumeGame = () => {
    Incorporato.pausa = false;
    TopPet.resumeSound();
  };

  const createArea = () => {
    const launchedAsApp = ParentsArea.isAppLaunch('top-pet');
    return ParentsArea.createParentsArea({
      gameId: 'top-pet',
      difficulty: 'small',
      timer: launchedAsApp,
      version: '1.0',
      links: launchedAsApp ? [] : [{ label: 'Altri giochi', url: LAB_ADDRESS }],
      isMuted: TopPet.isMuted,
      isAtBreak: TopPet.isAtBreak,
      beforeRest: TopPet.saveNow,
      onPause: pauseGame,
      onResume: resumeGame,
    });
  };

  const startParentsArea = () => {
    const padlock = document.getElementById('padlock');
    let parentsArea;
    try {
      parentsArea = createArea();
      parentsArea.attachEntry(padlock);
      TopPet.onBreak(() => parentsArea.notifyBreak());
      parentsArea.guardLink(document.getElementById('lab'));
      padlock.hidden = false;
    } catch (error) {
      console.error(error);
      parentsArea?.destroy();
      TopPet.onBreak(() => {});
      resumeGame();
    }
  };

  if (!Incorporato.attivo && ParentsArea) startParentsArea();
}
