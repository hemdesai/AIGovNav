{ pkgs }: {
  deps = [
    pkgs.nodejs_18
    pkgs.nodePackages.typescript
    pkgs.nodePackages.typescript-language-server
    pkgs.sqlite
    pkgs.git
  ];
}