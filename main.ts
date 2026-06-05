namespace Chess {
    export const PROJECT_ID = "Chess";

    export const MAIN = new Game(
        PROJECT_ID,
        {
            author: "Chemthunder",
            version: 1,
            license: "ARR",
            desc: "A simple game of Chess dependent on the honors system."
        }
    );
}

namespace PieceKind {
    export const Pawn = SpriteKind.create();
    export const Rook = SpriteKind.create();
    export const Bishop = SpriteKind.create();
    export const Knight = SpriteKind.create();
    export const King = SpriteKind.create();
    export const Queen = SpriteKind.create();
}

namespace PieceImage {
    export let BlackPawn = img`
        . . . . . . f f f f f . . . . .
        . . . . f f f f f f f f . . . .
        . . . f f f f f f f f f f . . .
        . . . f f f f f f f f f f . . .
        . . . f f f f f f f f f f f . .
        . . . f f f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f . . . .
        . . . . . f f f f f f . . . . .
        . . . . . . f f f f . . . . . .
        . . . . . f f f f f . . . . . .
        . . . . . f f f f f . . . . . .
        . . . . . f f f f f f . . . . .
        . . . . . f f f f f f f . . . .
        . . . . . f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
    `;
    export let WhitePawn = img`
        . . . . . . 1 1 1 1 1 . . . . .
        . . . . 1 1 1 1 1 1 1 1 . . . .
        . . . 1 1 1 1 1 1 1 1 1 1 . . .
        . . . 1 1 1 1 1 1 1 1 1 1 . . .
        . . . 1 1 1 1 1 1 1 1 1 1 1 . .
        . . . 1 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 . . . .
        . . . . . 1 1 1 1 1 1 . . . . .
        . . . . . . 1 1 1 1 . . . . . .
        . . . . . 1 1 1 1 1 . . . . . .
        . . . . . 1 1 1 1 1 . . . . . .
        . . . . . 1 1 1 1 1 1 . . . . .
        . . . . . 1 1 1 1 1 1 1 . . . .
        . . . . . 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
    `;

    export let BlackRook = img`
        . . . . . . . . . . . . . . . .
        . . . f f f f f f f f f f f . .
        . . . f f f f f f f f f f f . .
        . . . f f f f f f f f f f f . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f f f . .
        . . . . f f f f f f f f f f . .
        . . . . f f f f f f f f f f . .
        . . . . f f f f f f f f f f f .
        . . f f f f f f f f f f f f f .
        f f f f f f f f f f f f f f f f
        f f f f f f f f f f f f f f f f
        f f f f f f f f f f f f f f f f
    `;
    export let WhiteRook = img`
        . . . . . . . . . . . . . . . .
        . . . 1 1 1 1 1 1 1 1 1 1 1 . .
        . . . 1 1 1 1 1 1 1 1 1 1 1 . .
        . . . 1 1 1 1 1 1 1 1 1 1 1 . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 1 . .
        . . . . 1 1 1 1 1 1 1 1 1 1 . .
        . . . . 1 1 1 1 1 1 1 1 1 1 . .
        . . . . 1 1 1 1 1 1 1 1 1 1 1 .
        . . 1 1 1 1 1 1 1 1 1 1 1 1 1 .
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
    `;

    export let BlackKnight = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f f . . .
        . . . . f f f f f f f f . . . .
        . . . f f f 1 f f f f . . . . .
        . . f f f f f f f f f f . . . .
        . . f f f f f f f f f f f . . .
        . . . . f f f f f f f f f f . .
        . . . . . . f f f f f f f f . .
        . . . . . . f f f f f f f f . .
        . . . . . . f f f f f f f f . .
        . . . . f f f f f f f f f . . .
        . . f f f f f f f f f f f . . .
        . . . f f f f f f f f f . . . .
    `;
    export let WhiteKnight = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 . . . .
        . . . 1 1 1 f 1 1 1 1 . . . . .
        . . 1 1 1 1 1 1 1 1 1 1 . . . .
        . . 1 1 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 1 1 1 . .
        . . . . . . 1 1 1 1 1 1 1 1 . .
        . . . . . . 1 1 1 1 1 1 1 1 . .
        . . . . . . 1 1 1 1 1 1 1 1 . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . 1 1 1 1 1 1 1 1 1 1 1 . . .
        . . . 1 1 1 1 1 1 1 1 1 . . . .
    `;

    export let BlackBishop = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . f f . . . . . . .
        . . . . . f f f f f . . . . . .
        . . . f f f f f f f f . . . . .
        . . . f f f f 1 f f f f f . . .
        . . . f f f 1 1 1 f f f f f . .
        . . . f f f f 1 f f f f f f . .
        . . . . f f f f f f f f f . . .
        . . . . . f f f f f f . . . . .
        . . . . . . f f f f . . . . . .
        . . . . . . f f f f . . . . . .
        . . . . . . f f f f . . . . . .
        . . . . . f f f f f f . . . . .
        . . . . f f f f f f f f . . . .
        . . . . f f f f f f f f f . . .
        . . f f f f f f f f f f f f . .
    `;
    export let WhiteBishop = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . 1 1 . . . . . . .
        . . . . . 1 1 1 1 1 . . . . . .
        . . . 1 1 1 1 1 1 1 1 . . . . .
        . . . 1 1 1 1 f 1 1 1 1 1 . . .
        . . . 1 1 1 f f f 1 1 1 1 1 . .
        . . . 1 1 1 1 f 1 1 1 1 1 1 . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . . . . 1 1 1 1 1 1 . . . . .
        . . . . . . 1 1 1 1 . . . . . .
        . . . . . . 1 1 1 1 . . . . . .
        . . . . . . 1 1 1 1 . . . . . .
        . . . . . 1 1 1 1 1 1 . . . . .
        . . . . 1 1 1 1 1 1 1 1 . . . .
        . . . . 1 1 1 1 1 1 1 1 1 . . .
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
    `;

    export let BlackKing = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . f . . . . . . . . . .
        . . . . . f f . . f f . f f f .
        . . . . f f f . f f f f f f f .
        f f f . f f f f f f f f f f . .
        . f f f f f f f f f f f f f . .
        . f f f f f f f f f f f f f . .
        . . f f f f f f f f f f f f . .
        . . . f f f 1 1 1 1 1 f f f . .
        . . . . 1 1 1 f f f f 1 f f . .
        . . . . f f f f f f f f 1 . . .
        . . . f f f f f f f f f f . . .
        . . f f f f f f f f f f . . . .
        . . f f f f f f f f f f f f . .
        . f f f f f f f f f f f f f . .
    `;
    export let WhiteKing = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . 1 . . . . . . . . . .
        . . . . . 1 1 . . 1 1 . 1 1 1 .
        . . . . 1 1 1 . 1 1 1 1 1 1 1 .
        1 1 1 . 1 1 1 1 1 1 1 1 1 1 . .
        . 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
        . 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
        . . . 1 1 1 f f f f f 1 1 1 . .
        . . . . f f f 1 1 1 1 f f 1 . .
        . . . . 1 1 1 1 1 1 1 1 f . . .
        . . . 1 1 1 1 1 1 1 1 1 1 . . .
        . . 1 1 1 1 1 1 1 1 1 1 . . . .
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
        . 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
    `;

    export let BlackQueen = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . f f . . . . . . .
        . . . . . . f f f f . f f f f .
        . . . . . f f f f f f f f f f .
        . f f f f f f f f f f f f f f .
        . f f f f f f f f f f 1 f f f .
        . f f f f f f f f f 1 1 1 f f .
        . f f 1 1 1 f f f 1 1 1 1 f f .
        . f f 1 1 1 1 1 1 1 1 1 f f f .
        . f f 1 1 1 1 f f f 1 1 f f . .
        . f f f 1 f f f f f f f f f . .
        . . f f f f f f f f f f f f . .
        . . f f f f f f f f f f f f . .
        . . . f f f f f f f f f f . . .
        . . . . f f f f f f f . . . . .
    `;
    export let WhiteQueen = img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . 1 1 . . . . . . .
        . . . . . . 1 1 1 1 . 1 1 1 1 .
        . . . . . 1 1 1 1 1 1 1 1 1 1 .
        . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 .
        . 1 1 1 1 1 1 1 1 1 1 f 1 1 1 .
        . 1 1 1 1 1 1 1 1 1 f f f 1 1 .
        . 1 1 f f f 1 1 1 f f f f 1 1 .
        . 1 1 f f f f f f f f f 1 1 1 .
        . 1 1 f f f f 1 1 1 f f 1 1 . .
        . 1 1 1 f 1 1 1 1 1 1 1 1 1 . .
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . .
        . . . 1 1 1 1 1 1 1 1 1 1 . . .
        . . . . 1 1 1 1 1 1 1 . . . . .
    `;

    export function adjust(s: Image, black: boolean): Image {
        replaceAllNonTransparent(s, black ? 15 : 1);
        return s;
    }
}

namespace Chess.Pipelines.Placer {
    export function place(a: Image, kind: number, positions: tiles.Location[], black: boolean) {
        for (let i of positions) {
            const s = sprites.create(a, kind);

            tiles.placeOnTile(s, i);

            Full.Pieces.push(s);
            pause(30);
        }
    }
}

namespace Chess.Pipelines {
    export const Depo = new PipelineDepo();

    export class Full implements Pipeline {
        /// PACKETS
        private GamePayload: Payload = new Payload();
        private PickupPayload: Payload = new Payload();
        private MenuEntriesPayload: Payload = new Payload();

        private static HeldSprite: Sprite = null;
        private static SHeldSprite: Sprite = null;

        private static Player: Sprite = null;
        private static SPlayer: Sprite = null;

        public static Pieces: Sprite[] = [];

        private static PlayerOneColor: number = null;

        public constructor() { }

        public getPlayer1Color(): number {
            const a = randint(1, 14);
            if (a == game.Color.Tan || a == game.Color.DarkPurple) {
                return this.getPlayer1Color();
            }
            Full.PlayerOneColor = a;
            return a;
        }

        public getPlayer2Color(): number {
            const a = randint(2, 14);
            if (a == game.Color.Tan || a == game.Color.DarkPurple || a == Full.PlayerOneColor) {
                return this.getPlayer1Color();
            }
            return a;
        }

        public assemble() {
            enablePrint()
            this.GamePayload.attach(function primary() {
                let p1c = this.getPlayer1Color();
                let p2c = this.getPlayer2Color();

                const cursor = sprites.create(createImage(6, 6, p1c), SpriteKind.Placeholder);
                controller.player1.moveSprite(cursor, 150, 150);
                cursor.z = 9;

                const secondCursor = sprites.create(createImage(6, 6, p2c), SpriteKind.Placeholder);
                controller.player2.moveSprite(secondCursor, 150, 150);
                secondCursor.z = 9;

                Full.Player = cursor;
                Full.SPlayer = secondCursor;

                tiles.setCurrentTilemap(tilemap`chessboard`);

                tiles.placeOnTile(cursor, tiles.getTileLocation(3, 4));
                tiles.placeOnTile(secondCursor, tiles.getTileLocation(4, 3));

                scene.cameraFollowSprite(cursor);

                this.setupBlack();
                this.setupWhite();
            });

            this.PickupPayload.attach(function primary() {
                const p = Full.Player;
                const sp = Full.SPlayer;

                controller.player1.A.onEvent(ControllerButtonEvent.Pressed, function () {
                    if (Full.HeldSprite == null) {
                        Full.Pieces.forEach(piece => {
                            if (p.overlapsWith(piece)) {
                                Full.HeldSprite = piece;
                            }
                        });
                    } else {
                        const piece = Full.HeldSprite;

                        tiles.placeOnTile(piece, p.tilemapLocation());

                        Full.HeldSprite = null;
                        piece.follow(p, 0, 0);
                    }
                });

                controller.player2.A.onEvent(ControllerButtonEvent.Pressed, function () {
                    if (Full.SHeldSprite == null) {
                        Full.Pieces.forEach(piece => {
                            if (sp.overlapsWith(piece)) {
                                Full.SHeldSprite = piece;
                            }
                        });
                    } else {
                        const piece = Full.SHeldSprite;

                        tiles.placeOnTile(piece, sp.tilemapLocation());

                        Full.SHeldSprite = null;
                        piece.follow(sp, 0, 0);
                    }
                });

                controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
                    if (Full.HeldSprite == null) {
                        Full.Pieces.forEach(piece => {
                            if (p.overlapsWith(piece)) {
                                let a = piece.image;

                                if (piece.image == PieceImage.BlackKing) {
                                    game.setGameOverMessage(true, "White wins!");
                                    game.gameOver(true);
                                }

                                if (piece.image == PieceImage.WhiteKing) {
                                    game.setGameOverMessage(true, "Black wins!");
                                    game.gameOver(true);
                                }

                                sprites.destroy(piece);
                            }
                        });
                    }
                });

                game.onUpdate(function () {
                    let followSpeed = 150;
                    let turnrate = 125;

                    Full.Pieces.forEach(piece => {
                        if (Full.HeldSprite == piece) {
                            piece.follow(
                                p,
                                followSpeed,
                                turnrate
                            );
                        }

                        if (Full.SHeldSprite == piece) {
                            piece.follow(
                                sp,
                                followSpeed,
                                turnrate
                            );
                        }
                    });
                });
            });

            this.MenuEntriesPayload.attach(function primary() {
                scene.systemMenu.addEntry(() => "DIRECTIONS", function () {
                    scene.systemMenu.closeMenu();

                    game.showLongText(
                        `
                        Press A to pick up a piece.
                        A again to place it down.
                        `,
                        DialogLayout.Center
                    );

                    game.showLongText(
                        `B removes a piece from the game.
                        Removal of the King will end the game.`,
                        DialogLayout.Center
                    );
                }, PieceImage.BlackQueen);
            });
            this.MenuEntriesPayload.attach(function secondary() {
                scene.systemMenu.addEntry(() => "RESTART", function () {
                    scene.systemMenu.closeMenu();

                    game.reset();
                }, PieceImage.BlackRook);
            });
        }

        public setupBlack() {
            for (let i = 0; i < 8; i++) {
                const loc = tiles.getTileLocation(i, 6);

                const pawn = sprites.create(PieceImage.BlackPawn, PieceKind.Pawn);

                tiles.placeOnTile(pawn, loc);

                Full.Pieces.push(pawn);
                
                pause(30);
            }

            Placer.place(PieceImage.BlackRook, PieceKind.Rook, [
                tiles.getTileLocation(0, 7),
                tiles.getTileLocation(7, 7)
            ], true);

            Placer.place(PieceImage.BlackKnight, PieceKind.Knight, [
                tiles.getTileLocation(1, 7),
                tiles.getTileLocation(6, 7)
            ], true);

            Placer.place(PieceImage.BlackBishop, PieceKind.Bishop, [
                tiles.getTileLocation(2, 7),
                tiles.getTileLocation(5, 7)
            ], true);

            Placer.place(PieceImage.BlackKing, PieceKind.King, [
                tiles.getTileLocation(3, 7)
            ], true);

            Placer.place(PieceImage.BlackQueen, PieceKind.Queen, [
                tiles.getTileLocation(4, 7)
            ], true);
        }

        public setupWhite() {
            for (let i = 0; i < 8; i++) {
                const loc = tiles.getTileLocation(i, 1);

                const pawn = sprites.create(PieceImage.WhitePawn, PieceKind.Pawn);

                tiles.placeOnTile(pawn, loc);

                Full.Pieces.push(pawn);

                pause(30);
            }

            Placer.place(PieceImage.WhiteRook, PieceKind.Rook, [
                tiles.getTileLocation(0, 0),
                tiles.getTileLocation(7, 0)
            ], false);

            Placer.place(PieceImage.WhiteKnight, PieceKind.Knight, [
                tiles.getTileLocation(1, 0),
                tiles.getTileLocation(6, 0)
            ], false);

            Placer.place(PieceImage.WhiteBishop, PieceKind.Bishop, [
                tiles.getTileLocation(2, 0),
                tiles.getTileLocation(5, 0)
            ], false);

            Placer.place(PieceImage.WhiteKing, PieceKind.King, [
                tiles.getTileLocation(4, 0)
            ], false);

            Placer.place(PieceImage.WhiteQueen, PieceKind.Queen, [
                tiles.getTileLocation(3, 0)
            ], false);
        }

        public getPayloads(): Payload[] {
            return [
                this.GamePayload,
                this.PickupPayload,
                this.MenuEntriesPayload
            ];
        }

        public getDeployDepo(): PipelineDepo {
            return Depo;
        }

        public getId(): string {
            return "Chess/Full";
        }
    }

    Depo.bootstrapNew(new Full());
    Depo.lockAndLoad();
}