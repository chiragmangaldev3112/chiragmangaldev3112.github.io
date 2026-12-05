import {GithubData} from '../dataDef';
import {getLinkedinData} from './archivedLinkedinData';
import {featuredItems} from './featuredData';
import {getPinnedRepos} from './pinnedRepoData';
import {getReadmeAndProfileData} from './readmeData';

export async function getAllGithubData(username: string) {
  // Add all function calls here to collect all github data
  // in one place:
  const {about, contactSection, heroData, socialLinks, skills} = await getReadmeAndProfileData(username);
  const {education, experience, testimonialSection} = await getLinkedinData(username);
  const pinnedItems = await getPinnedRepos(username);
  const portfolioItems = [...featuredItems, ...pinnedItems.filter(p => !featuredItems.some(f => f.title === p.title))];
  const githubData: GithubData = {
    about,
    contactSection,
    education,
    experience,
    heroData,
    portfolioItems,
    socialLinks,
    skills,
    testimonialSection,
  };
  return githubData;
}
