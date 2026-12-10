/**
 * トップページのテスト
 *
 * このテストファイルは、src/app/page.tsxの機能をテストします。
 * アプリ一覧の表示と作成者情報の表示をテストしています。
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import Home from '@/app/page';
import {apps, AUTHOR} from '@/app/apps/data';
import '@testing-library/jest-dom';

const reversiApp = {
    id: 'reversi',
    name: 'リバーシアプリ',
    siteUrl: 'https://reversi-next-js-app.vercel.app/',
} as const;

const amplyApp = {
    id: 'amply',
    name: '消費アンペア計算アプリ',
    githubUrl: 'https://github.com/TakuyaFukumura/amply-next-js-app',
    siteUrl: 'https://amply-next-js-app.vercel.app/',
} as const;

const bmiLogApp = {
    id: 'bmilog',
    name: 'BMI・体重可視化アプリ',
    githubUrl: 'https://github.com/TakuyaFukumura/bmilog-next-js-app',
    siteUrl: 'https://bmilog-next-js-app.vercel.app/',
} as const;

const lifeTimeApp = {
    id: 'life-time',
    name: '人生可視化アプリ',
    githubUrl: 'https://github.com/TakuyaFukumura/life-time-next-js-app',
    siteUrl: 'https://life-time-next-js-app.vercel.app/',
} as const;

const incomeViewerApp = {
    id: 'income-viewer',
    name: '収入可視化アプリ',
    githubUrl: 'https://github.com/TakuyaFukumura/income-viewer-next-js-app',
    siteUrl: 'https://income-viewer-next-js-app.vercel.app/',
} as const;

const textSpeakerApp = {
    id: 'text-speaker',
    name: 'テキスト読み上げアプリ',
    githubUrl: 'https://github.com/TakuyaFukumura/text-speaker-next-js-app',
    siteUrl: 'https://text-speaker-next-js-app.vercel.app/',
} as const;

const financialLiteracyApp = {
    id: 'financial-literacy',
    name: '金融リテラシー学習サイト',
    githubUrl: 'https://github.com/TakuyaFukumura/financial-literacy',
    siteUrl: 'https://financial-literacy-kappa.vercel.app/',
} as const;

// next/link のモック
jest.mock('next/link', () => {
    const MockLink = ({children, href, ...rest}: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
        <a href={href} {...rest}>{children}</a>
    );
    MockLink.displayName = 'MockLink';
    return MockLink;
});

// next/navigation のモック
jest.mock('next/navigation', () => ({
    useRouter: () => ({push: jest.fn()}),
}));

describe('Home', () => {
    beforeEach(() => {
        render(<Home/>);
    });

    describe('作成者情報', () => {
        it('作成者名が表示される', () => {
            expect(screen.getByText(AUTHOR.name)).toBeInTheDocument();
        });

        it('作成者のGitHubリンクが表示される', () => {
            const link = screen.getByRole('link', {name: AUTHOR.name});
            expect(link).toHaveAttribute('href', AUTHOR.githubUrl);
        });

        it('「作成者」ラベルが表示される', () => {
            expect(screen.getByText('作成者')).toBeInTheDocument();
        });

        it('「自作アプリ一覧」ラベルが表示される', () => {
            expect(screen.getByText('自作アプリ一覧')).toBeInTheDocument();
        });
    });

    describe('アプリ一覧', () => {
        it('全アプリのタイルが表示される', () => {
            apps.forEach((app) => {
                expect(screen.getByText(app.name)).toBeInTheDocument();
            });
        });

        it('積立投資シミュレーターがブログアプリより前に表示される', () => {
            const appNames = screen.getAllByRole('heading', {level: 2}).map((heading) => heading.textContent);

            expect(appNames.indexOf('積立投資シミュレーター')).toBeLessThan(appNames.indexOf('ブログアプリ'));
        });

        it('BMI・体重可視化アプリがブログアプリより前に表示される', () => {
            const appNames = screen.getAllByRole('heading', {level: 2}).map((heading) => heading.textContent);

            expect(appNames.indexOf('BMI・体重可視化アプリ')).toBeLessThan(appNames.indexOf('ブログアプリ'));
        });

        it('人生可視化アプリが一覧に追加されている', () => {
            expect(screen.getByText(lifeTimeApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${lifeTimeApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', lifeTimeApp.siteUrl);

            const githubLink = screen.getByRole('link', {
                name: `${lifeTimeApp.name} のGitHubを見る（新しいタブで開く）`,
            });
            expect(githubLink).toHaveAttribute('href', lifeTimeApp.githubUrl);

            const detailLink = screen.getByRole('link', {
                name: `${lifeTimeApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${lifeTimeApp.id}`);
        });

        it('収入可視化アプリが一覧に追加されている', () => {
            expect(screen.getByText(incomeViewerApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${incomeViewerApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', incomeViewerApp.siteUrl);

            const githubLink = screen.getByRole('link', {
                name: `${incomeViewerApp.name} のGitHubを見る（新しいタブで開く）`,
            });
            expect(githubLink).toHaveAttribute('href', incomeViewerApp.githubUrl);

            const detailLink = screen.getByRole('link', {
                name: `${incomeViewerApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${incomeViewerApp.id}`);
        });

        it('テキスト読み上げアプリが一覧に追加されている', () => {
            expect(screen.getByText(textSpeakerApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${textSpeakerApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', textSpeakerApp.siteUrl);

            const githubLink = screen.getByRole('link', {
                name: `${textSpeakerApp.name} のGitHubを見る（新しいタブで開く）`,
            });
            expect(githubLink).toHaveAttribute('href', textSpeakerApp.githubUrl);

            const detailLink = screen.getByRole('link', {
                name: `${textSpeakerApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${textSpeakerApp.id}`);
        });

        it('金融リテラシー学習サイトが一覧に追加されている', () => {
            expect(screen.getByText(financialLiteracyApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${financialLiteracyApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', financialLiteracyApp.siteUrl);

            const githubLink = screen.getByRole('link', {
                name: `${financialLiteracyApp.name} のGitHubを見る（新しいタブで開く）`,
            });
            expect(githubLink).toHaveAttribute('href', financialLiteracyApp.githubUrl);

            const detailLink = screen.getByRole('link', {
                name: `${financialLiteracyApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${financialLiteracyApp.id}`);
        });

        it('各アプリの簡易説明が表示される', () => {
            apps.forEach((app) => {
                expect(screen.getByText(app.shortDescription)).toBeInTheDocument();
            });
        });

        it('各アプリにデプロイ先リンクが表示される', () => {
            const siteLinks = screen.getAllByRole('link', {name: /のサイトを見る/});
            const appsWithSiteUrlCount = apps.filter((app) => app.siteUrl).length;
            expect(siteLinks).toHaveLength(appsWithSiteUrlCount);
        });

        it('各アプリのデプロイ先リンクが正しいhrefを持つ', () => {
            apps.forEach((app) => {
                if (app.siteUrl) {
                    const siteLinks = screen.getAllByRole('link', {name: /のサイトを見る/});
                    const siteLink = siteLinks.find((l) => l.getAttribute('href') === app.siteUrl);
                    expect(siteLink).toBeInTheDocument();
                }
            });
        });

        it('各アプリのデプロイ先リンクにaria-labelが設定される', () => {
            apps.forEach((app) => {
                if (app.siteUrl) {
                    const siteLink = screen.getByRole('link', {
                        name: `${app.name} のサイトを見る（新しいタブで開く）`,
                    });
                    expect(siteLink).toBeInTheDocument();
                }
            });
        });

        it('各アプリにGitHubリンクが横並びで表示される', () => {
            apps.forEach((app) => {
                const githubLink = screen.getByRole('link', {
                    name: `${app.name} のGitHubを見る（新しいタブで開く）`,
                });
                expect(githubLink).toHaveAttribute('href', app.githubUrl);
                expect(githubLink).toHaveAttribute('target', '_blank');
                expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
                expect(githubLink.parentElement).toHaveClass('flex-row');
            });
        });

        it('各アプリ名が表示される', () => {
            apps.forEach((app) => {
                expect(screen.getByText(app.name)).toBeInTheDocument();
            });
        });

        it('各カードに詳細ページへのオーバーレイリンクが存在する', () => {
            apps.forEach((app) => {
                const overlayLink = screen.getByRole('link', {
                    name: `${app.name} の詳細を見る`,
                });
                expect(overlayLink).toHaveAttribute('href', `/apps/${app.id}`);
            });
        });

        it('リバーシアプリが一覧に追加されている', () => {
            expect(screen.getByText(reversiApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${reversiApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', reversiApp.siteUrl);

            const detailLink = screen.getByRole('link', {
                name: `${reversiApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${reversiApp.id}`);
        });

        it('消費アンペア計算アプリが一覧に追加されている', () => {
            expect(screen.getByText(amplyApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${amplyApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', amplyApp.siteUrl);

            const detailLink = screen.getByRole('link', {
                name: `${amplyApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${amplyApp.id}`);
        });

        it('BMI・体重可視化アプリが一覧に追加されている', () => {
            expect(screen.getByText(bmiLogApp.name)).toBeInTheDocument();

            const siteLink = screen.getByRole('link', {
                name: `${bmiLogApp.name} のサイトを見る（新しいタブで開く）`,
            });
            expect(siteLink).toHaveAttribute('href', bmiLogApp.siteUrl);

            const githubLink = screen.getByRole('link', {
                name: `${bmiLogApp.name} のGitHubを見る（新しいタブで開く）`,
            });
            expect(githubLink).toHaveAttribute('href', bmiLogApp.githubUrl);

            const detailLink = screen.getByRole('link', {
                name: `${bmiLogApp.name} の詳細を見る`,
            });
            expect(detailLink).toHaveAttribute('href', `/apps/${bmiLogApp.id}`);
        });

        it('「詳細を見る →」リンクが表示されない', () => {
            const detailLinks = screen.queryAllByText('詳細を見る →');
            expect(detailLinks).toHaveLength(0);
        });
    });
});
