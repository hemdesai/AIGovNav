{ pkgs }: {
  deps = [
    pkgs.nodejs-20
    pkgs.nodePackages.typescript
    pkgs.nodePackages.typescript-language-server
    pkgs.sqlite
    pkgs.git
    pkgs.openssl
    pkgs.pkg-config
    pkgs.python3
    pkgs.gcc
  ];
  env = {
    LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [
      pkgs.openssl
    ];
  };
}